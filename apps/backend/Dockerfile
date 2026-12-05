# Build from the repo root: docker build -f apps/backend/Dockerfile .
FROM node:22-slim AS build
RUN corepack enable && apt-get update -y && apt-get install -y openssl && rm -rf /var/lib/apt/lists/*
WORKDIR /repo
COPY . .
RUN pnpm install --frozen-lockfile=false
RUN pnpm --filter @duct/shared-config build && pnpm --filter @duct/shared-types build && pnpm --filter @duct/validation build
RUN pnpm --filter @duct/backend prisma generate && pnpm --filter @duct/backend build

FROM node:22-slim
RUN apt-get update -y && apt-get install -y openssl && rm -rf /var/lib/apt/lists/*
WORKDIR /repo
ENV NODE_ENV=production
COPY --from=build /repo /repo
WORKDIR /repo/apps/backend
EXPOSE 4000
# Run migrations on release (e.g. platform release command): pnpm prisma migrate deploy
CMD ["node", "dist/src/main.js"]
