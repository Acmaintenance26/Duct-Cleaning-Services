# Optional (Vercel is the recommended host). Build from repo root: docker build -f apps/admin/Dockerfile --build-arg NEXT_PUBLIC_API_URL=https://api.example.com/api/v1 .
FROM node:22-slim
RUN corepack enable
WORKDIR /repo
COPY . .
ARG NEXT_PUBLIC_API_URL
RUN pnpm install --frozen-lockfile=false \
 && pnpm --filter @duct/shared-config build && pnpm --filter @duct/shared-types build && pnpm --filter @duct/validation build \
 && pnpm --filter @duct/admin build
WORKDIR /repo/apps/admin
EXPOSE 3001
CMD ["pnpm", "start"]
