FROM node:22-alpine

LABEL io.modelcontextprotocol.server.name="io.github.viralradar-ai/siteintel-mcp"
LABEL org.opencontainers.image.source="https://github.com/viralradar-ai/siteintel-mcp"
LABEL org.opencontainers.image.description="SiteIntel MCP Server — USD 1.50 Web Reader, Tech-Stack X-Ray & SEO/Lead Intel"
LABEL org.opencontainers.image.licenses="MIT"

WORKDIR /app

COPY package.json tsconfig.json ./
COPY src ./src
COPY skill ./skill

RUN npm install && npm run build

ENTRYPOINT ["node", "dist/index.js"]
