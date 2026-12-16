FROM node:24-alpine

WORKDIR /app
RUN apk add --no-cache python3 make g++ \
    && corepack enable && corepack prepare pnpm@10.28.1 --activate
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY api/ai-services-adonis/package.json ./api/ai-services-adonis/
RUN pnpm --filter meal-planning-ai-service-adonis install --frozen-lockfile
COPY api/ai-services-adonis/ ./api/ai-services-adonis/

WORKDIR /app/api/ai-services-adonis
RUN pnpm run build
CMD ["node", "build/bin/server.js"]
