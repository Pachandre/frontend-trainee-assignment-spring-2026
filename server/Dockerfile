FROM node:20-slim AS builder

ENV PNPM_HOME="/pnpm"
ENV PATH="$PNPM_HOME:$PATH"
RUN corepack enable

WORKDIR /app

COPY package.json pnpm-lock.yaml ./

RUN pnpm install --frozen-lockfile

COPY tsconfig.json ./
COPY server.ts ./
COPY src ./src
COPY data ./data

RUN pnpm run build

FROM node:20-slim

WORKDIR /app

COPY --from=builder /app/dist ./dist
COPY --from=builder /app/package.json /app/pnpm-lock.yaml ./
COPY --from=builder /app/data ./dist/data

RUN corepack enable && pnpm install --frozen-lockfile --prod

EXPOSE 8080

ENV NODE_ENV=production

CMD ["node", "dist/server.js"]