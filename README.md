This is Seve Kim's personal site, a [Next.js](https://nextjs.org/) app. A read-only [MCP](https://modelcontextprotocol.io) server at `/api/mcp` serves the public pages in this repo (profile, now, links, colophon, writing) over Streamable HTTP. No auth, no database, no secrets, no write tools.

`https://www.seve.kim` currently serves a different static site, so that host will not answer `/api/mcp` until this app is what that domain deploys. Use localhost, or the Vercel URL of a deployment of this repo.

## MCP server

Endpoint: `http://localhost:3000/api/mcp` while `npm run dev` or `npm run start` is running. After a deploy of this app, use `https://<deployment-host>/api/mcp`.

### Cursor

`.cursor/mcp.json`:

```json
{
  "mcpServers": {
    "seve-kim": {
      "url": "http://localhost:3000/api/mcp"
    }
  }
}
```

Swap the URL for the deployment host when you are not running the app locally. Streamable HTTP, no headers.

### Claude Desktop

Claude Desktop still launches local stdio servers. Proxy this endpoint with [`mcp-remote`](https://www.npmjs.com/package/mcp-remote):

```json
{
  "mcpServers": {
    "seve-kim": {
      "command": "npx",
      "args": ["-y", "mcp-remote", "http://localhost:3000/api/mcp"]
    }
  }
}
```

macOS config path: `~/Library/Application Support/Claude/claude_desktop_config.json`. Restart the app after editing.

### MCP Inspector

In one terminal, `npm run dev`. In another:

```bash
npx --yes @modelcontextprotocol/inspector
```

Open the printed URL. Transport: **Streamable HTTP**. URL: `http://localhost:3000/api/mcp`. Then use the tools tab (`get_profile`, `get_now`, `list_writing`, `read_writing`) or the resources tab (`site://profile`, `site://now`, `site://links`, `site://colophon`, `site://writing`, `site://writing/{slug}`).

### curl

```bash
curl -s http://localhost:3000/api/mcp \
  -H 'content-type: application/json' \
  -H 'accept: application/json, text/event-stream' \
  -d '{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-06-18","capabilities":{},"clientInfo":{"name":"curl","version":"0.0.1"}}}'

curl -s http://localhost:3000/api/mcp \
  -H 'content-type: application/json' \
  -H 'accept: application/json, text/event-stream' \
  -d '{"jsonrpc":"2.0","id":2,"method":"tools/list"}'

curl -s http://localhost:3000/api/mcp \
  -H 'content-type: application/json' \
  -H 'accept: application/json, text/event-stream' \
  -d '{"jsonrpc":"2.0","id":3,"method":"tools/call","params":{"name":"get_profile","arguments":{}}}'
```

This is a [Next.js](https://nextjs.org/) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/basic-features/font-optimization) to automatically optimize and load Inter, a custom Google Font.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js/) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/deployment) for more details.
