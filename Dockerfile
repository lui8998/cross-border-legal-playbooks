FROM node:22-alpine

WORKDIR /app
COPY mcp ./mcp
COPY benchmark ./benchmark
COPY checklists ./checklists
COPY templates ./templates
COPY SKILL.md README.md LICENSE ./

ENTRYPOINT ["node", "mcp/server.mjs"]
