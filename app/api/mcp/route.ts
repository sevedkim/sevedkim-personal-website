import { ResourceNotFoundError, ResourceTemplate } from '@modelcontextprotocol/server'
import { createMcpHandler } from 'mcp-handler'
import { z } from 'zod'
import {
  colophonMarkdown,
  essayMarkdown,
  linksMarkdown,
  nowMarkdown,
  profileMarkdown,
  toolAnnotations,
  writingIndexMarkdown,
  writingSlugs,
} from '@/lib/site'
import { essays } from '@/lib/writing'

const slugSchema = z.enum(writingSlugs())

function text(body: string) {
  return { content: [{ type: 'text' as const, text: body }] }
}

function markdownResource(uri: string, body: string) {
  return {
    contents: [{ uri, mimeType: 'text/markdown', text: body }],
  }
}

function one(value: string | string[]): string {
  return Array.isArray(value) ? (value[0] ?? '') : value
}

const handler = createMcpHandler(
  (server) => {
    server.registerTool(
      'get_profile',
      {
        title: 'Who Seve is',
        description:
          'Name, pronunciation, experience, projects, public links, and colophon from this website. The homepage has no biography or tagline.',
        annotations: toolAnnotations,
      },
      async () => text(profileMarkdown()),
    )

    server.registerTool(
      'get_now',
      {
        title: 'Now page',
        description: 'What Seve is focused on, from the /now page, including the previous update.',
        annotations: toolAnnotations,
      },
      async () => text(nowMarkdown()),
    )

    server.registerTool(
      'list_writing',
      {
        title: 'List writing',
        description: 'Every essay on /writing: slug, date, path, and a line taken from the piece.',
        annotations: toolAnnotations,
      },
      async () => text(writingIndexMarkdown()),
    )

    server.registerTool(
      'read_writing',
      {
        title: 'Read an essay',
        description: 'Full text of one essay. Use a slug from list_writing.',
        inputSchema: z.object({
          slug: slugSchema.describe('Essay slug, for example "execution" or "grape-growing".'),
        }),
        annotations: toolAnnotations,
      },
      async ({ slug }) => {
        const body = essayMarkdown(slug)
        if (!body) {
          return text(`No essay with slug "${slug}".`)
        }
        return text(body)
      },
    )

    server.registerResource(
      'profile',
      'site://profile',
      {
        title: 'Seve Kim',
        description: 'Name, pronunciation, experience, projects, links, and colophon.',
        mimeType: 'text/markdown',
      },
      async (uri) => markdownResource(uri.href, profileMarkdown()),
    )

    server.registerResource(
      'now',
      'site://now',
      {
        title: 'Now',
        description: 'Current and previous focus, from /now.',
        mimeType: 'text/markdown',
      },
      async (uri) => markdownResource(uri.href, nowMarkdown()),
    )

    server.registerResource(
      'links',
      'site://links',
      {
        title: 'Links',
        description: 'Public links from the site footer.',
        mimeType: 'text/markdown',
      },
      async (uri) => markdownResource(uri.href, linksMarkdown()),
    )

    server.registerResource(
      'colophon',
      'site://colophon',
      {
        title: 'Colophon',
        description: 'How the site is built, from /colophon.',
        mimeType: 'text/markdown',
      },
      async (uri) => markdownResource(uri.href, `# Colophon\n\n${colophonMarkdown()}`),
    )

    server.registerResource(
      'writing-index',
      'site://writing',
      {
        title: 'Writing',
        description: 'Index of essays on /writing.',
        mimeType: 'text/markdown',
      },
      async (uri) => markdownResource(uri.href, writingIndexMarkdown()),
    )

    server.registerResource(
      'essay',
      new ResourceTemplate('site://writing/{slug}', {
        list: async () => ({
          resources: essays.map((essay) => ({
            uri: `site://writing/${essay.slug}`,
            name: essay.slug,
            title: essay.title,
            description: `${essay.date}. ${essay.summary}`,
            mimeType: 'text/markdown',
          })),
        }),
        complete: {
          slug: (value) => writingSlugs().filter((slug) => slug.startsWith(value)),
        },
      }),
      {
        title: 'Essay',
        description: 'One essay. The slug is the path under /writing.',
        mimeType: 'text/markdown',
      },
      async (uri, variables) => {
        const slug = one(variables.slug)
        const body = essayMarkdown(slug)
        if (!body) {
          throw new ResourceNotFoundError(uri.href, `No essay with slug "${slug}".`)
        }
        return markdownResource(uri.href, body)
      },
    )
  },
  {
    serverInfo: { name: 'seve-kim', version: '0.1.0' },
    instructions:
      'Read-only text from Seve Kim\'s Next.js site. get_profile covers name, pronunciation, experience, projects, links, and colophon. get_now is the Now page. list_writing and read_writing are the essays. The homepage publishes no biography or tagline. No tool writes anything.',
  },
)

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

export { handler as GET, handler as POST, handler as DELETE }
