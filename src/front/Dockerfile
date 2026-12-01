
# Etapa 1: construir o frontend
FROM node:22-alpine AS build

WORKDIR /app

# Ativar o Corepack para disponibilizar o pnpm
RUN corepack enable

# Copiar os ficheiros de dependências
COPY package.json pnpm-lock.yaml ./

# Instalar as dependências
RUN pnpm install --frozen-lockfile

# Copiar o restante código
COPY . .

# Construir a aplicação Next.js
RUN pnpm build

# Etapa 2: executar o frontend
FROM node:22-alpine

WORKDIR /app

RUN corepack enable

COPY --from=build /app ./

ENV NODE_ENV=production

EXPOSE 3000

CMD ["pnpm", "start"]
