/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    // Keep the MCP SDK out of the webpack bundle. It is Node-only.
    serverComponentsExternalPackages: ['mcp-handler', '@modelcontextprotocol/server'],
  },
};

export default nextConfig;
