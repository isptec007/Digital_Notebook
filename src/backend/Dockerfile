FROM node:24-bookworm-slim AS base
WORKDIR /app
RUN chown node:node /app

FROM base AS development
COPY --chown=node:node package.json package-lock.json ./
USER node
RUN npm ci
COPY --chown=node:node . .
EXPOSE 3333
CMD ["node", "ace", "serve", "--hmr"]

FROM development AS build
RUN npm run build

FROM base AS production
ENV NODE_ENV=production
COPY --from=build --chown=node:node /app/build/ ./
USER node
RUN npm ci --omit=dev
EXPOSE 3333
CMD ["node", "bin/server.js"]
