
# Etapa 1: construir o frontend
FROM node:22-alpine AS build

WORKDIR /app

# Ativar o Corepack para disponibilizar o pnpm
RUN corepack enable

# Copiar os ficheiros de dependências
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./

# Instalar as dependências
RUN pnpm install --frozen-lockfile

# Copiar o restante código
COPY . .

# Construir a aplicação Next.js
ARG NEXT_PUBLIC_API_URL=http://localhost:3333
ENV NEXT_PUBLIC_API_URL=${NEXT_PUBLIC_API_URL}
RUN pnpm build

# Etapa 2: executar o frontend
FROM node:22-alpine

WORKDIR /app

COPY --from=build /app ./

ENV NODE_ENV=production

EXPOSE 3000

CMD ["npm", "start"]
