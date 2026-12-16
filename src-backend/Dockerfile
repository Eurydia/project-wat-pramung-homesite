FROM node:24-bookworm AS build
WORKDIR /app
ENV CI=true

COPY package.json pnpm-*.yaml ./
RUN npm install --global pnpm@12.15.0
RUN pnpm install --frozen-lockfile

COPY nest-cli.json tsconfig*.json ./
COPY src ./src
RUN pnpm build
RUN pnpm prune --prod

FROM node:24-bookworm-slim AS runtime
WORKDIR /app
ENV NODE_ENV=production PORT=${PORT}

COPY --from=build /app/package.json ./
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/dist ./dist

RUN install -d -o node -g node /app/data
USER node

WORKDIR /app/data
VOLUME ["/app/data"]

EXPOSE ${PORT}

CMD ["node", "/app/dist/main.js"]