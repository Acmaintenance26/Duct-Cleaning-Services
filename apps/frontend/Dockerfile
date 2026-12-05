# Optional (Vercel is the recommended host). Build from repo root: docker build -f apps/frontend/Dockerfile --build-arg NEXT_PUBLIC_API_URL=https://api.example.com/api/v1 .
FROM node:22-slim
RUN corepack enable
WORKDIR /repo
COPY . .
ARG NEXT_PUBLIC_API_URL
ARG NEXT_PUBLIC_SITE_URL
ENV NEXT_PUBLIC_API_URL=$NEXT_PUBLIC_API_URL NEXT_PUBLIC_SITE_URL=$NEXT_PUBLIC_SITE_URL NODE_ENV=production
RUN pnpm install --frozen-lockfile=false \
 && pnpm --filter @duct/shared-config build && pnpm --filter @duct/shared-types build && pnpm --filter @duct/validation build \
 && pnpm --filter @duct/frontend build
WORKDIR /repo/apps/frontend
EXPOSE 3000
CMD ["pnpm", "start"]
