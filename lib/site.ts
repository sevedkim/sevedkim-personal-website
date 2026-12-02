import { essayBySlug, essays, type Essay } from './writing'

const readOnly = {
  readOnlyHint: true,
  destructiveHint: false,
  idempotentHint: true,
  openWorldHint: false,
} as const

export const toolAnnotations = readOnly

export function profileMarkdown(): string {
  return `# Seve Kim

Pronounced "seh-vee".

The homepage does not publish a biography or a tagline. It lists experience, projects, and links to a few essays.

## Experience

- Spotify (current). Product for [Backstage](https://backstage.io).
- Unstoppable Domains. Led developer SDK for blockchain domain names.
- Wikimedia Foundation. Led API & developer experience platform.

## Projects

- [Spotify Portal](https://backstage.spotify.com/portal). Spotify's enterprise SaaS offering built on open source Backstage.
- [Blockchain Domain Resolution](https://github.com/unstoppabledomains/resolution). A library to resolve blockchain domain names.

## Links

${linksMarkdown()}

## Colophon

${colophonMarkdown()}

## Pages

- / — home
- /now — what he is focused on
- /writing — essays
- /colophon — how the site is built`
}

export function linksMarkdown(): string {
  return `- [Twitter](https://twitter.com/sevedkim)
- [Bluesky](https://bsky.app/profile/sevedkim.com)
- [Email](mailto:sevedkim@gmail.com)
- [LinkedIn](https://linkedin.com/in/sevedkim)`
}

export function nowMarkdown(): string {
  // The word "Training" on /now links to the worldbuilding article. Kept as published.
  return `# Now

## Current

As of December 22, 2024.

1. Designing garments for [Workhorse NYC](https://www.instagram.com/workhorsenyc/)
2. Picking up golf again while in Florida with family
3. Honing the craft of [worldbuilding](https://en.wikipedia.org/wiki/Worldbuilding) through visual storytelling

## Previously

As of August 26, 2024.

1. [Training](https://en.wikipedia.org/wiki/Worldbuilding) for my first New York City Marathon.
2. Creating software using Cursor + Claude + v0
3. Launching Spotify's first SaaS business, [Portal](https://backstage.spotify.com/portal)`
}

export function colophonMarkdown(): string {
  return `Last updated August 26, 2024.

- Built with [Next.js](https://nextjs.org/)
- Styled using [Tailwind CSS](https://tailwindcss.com/)
- Deployed on [Vercel](https://vercel.com/)
- Version control with [GitHub](https://github.com/)
- Developed using [Cursor](https://www.cursor.com/) and [Claude 3.5 Sonnet](https://www.anthropic.com)`
}

export function writingIndexMarkdown(): string {
  const years: number[] = []
  for (const essay of essays) {
    if (!years.includes(essay.year)) years.push(essay.year)
  }

  const sections = years.map((year) => {
    const items = essays
      .filter((essay) => essay.year === year)
      .map((essay) => essayLine(essay))
      .join('\n')
    return `## ${year}\n\n${items}`
  })

  return `# Writing\n\n${sections.join('\n\n')}`
}

function essayLine(essay: Essay): string {
  const listed =
    essay.indexTitle && essay.indexTitle !== essay.title
      ? ` Listed on /writing as "${essay.indexTitle}".`
      : ''
  return `- \`${essay.slug}\` — ${essay.indexDate} — [${essay.title}](${essay.path})
  ${essay.summary}${listed}`
}

export function essayMarkdown(slug: string): string | undefined {
  const essay = essayBySlug(slug)
  if (!essay) return undefined

  const listed =
    essay.indexTitle && essay.indexTitle !== essay.title
      ? `\nListed on /writing as "${essay.indexTitle}".`
      : ''

  return `# ${essay.title}

${essay.date}
Path: ${essay.path}
Slug: ${essay.slug}${listed}

${essay.body}`
}

export function writingSlugs(): [string, ...string[]] {
  const slugs = essays.map((essay) => essay.slug)
  return slugs as [string, ...string[]]
}
