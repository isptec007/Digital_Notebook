# Caderneta Digital do Coordenador de Turno

Aplicação web desenvolvida no âmbito da disciplina de Engenharia de Software I, no ISPTEC, para apoiar os coordenadores de turno na gestão de alunos, turmas e ocorrências escolares.

## Objectivo

Centralizar as informações escolares, facilitar o acompanhamento dos alunos e melhorar a organização das ocorrências e das medidas aplicadas.

## Funcionalidades do MVP

- Autenticação por palavra-passe e acesso por perfil.
- Gestão de turmas e alunos.
- Registo de ocorrências com associação de vários alunos.
- Registo das medidas aplicadas.
- Consulta do histórico individual do aluno.

## Estrutura do projecto

```text
Digital_Notebook/
├── docs/          # Requisitos e documentação
├── sprints/       # Registos das cinco Sprints
├── src/
│   ├── backend/   # AdonisJS, Lucid, Swagger UI e testes
│   └── front/     # Next.js
├── compose.yaml   # PostgreSQL, backend e frontend
├── .env.example  # Configuração local do Compose
├── .gitignore
├── LICENSE
├── processo.md    # Acordo de trabalho da equipa
└── README.md
```

## Documentação técnica

### Tecnologias

#### Frontend

| Tecnologia | Versão/uso no projecto |
|---|---|
| Next.js | 16.4.6 — framework React e roteamento da aplicação |
| React | 19.3.0 — construção da interface |
| TypeScript | 5 — tipagem estática |
| Tailwind CSS | 4.3.3 — estilos e layout |
| pnpm | 12.16.1 — gestão de dependências |
| ESLint | 9 — análise estática do código |

O frontend está localizado em `src/front/`. Os ficheiros de configuração e as páginas da aplicação usam a estrutura App Router do Next.js.

#### Backend

O backend do MVP usa AdonisJS 7, TypeScript e Lucid com PostgreSQL 17. Disponibiliza autenticação, turmas, alunos, ocorrências, medidas e histórico. As rotas estão em `src/backend/start/routes.ts`, sob `/api/v1`; `src/backend/openapi.yaml` é a fonte do contrato servido em YAML e JSON. [Implementação do backend do MVP](docs/backend-mvp.md)

### Executar com Docker

Instala o Docker com o plugin Compose. Usa Compose 2.32 ou superior para activar o modo de desenvolvimento com `--watch`. Na primeira execução, o Docker descarrega as imagens e as dependências.

Na raiz do repositório, cria o ficheiro de configuração e gera uma chave local:

```bash
cp .env.example .env
docker compose run --build --rm --no-deps backend node ace generate:key --show
```

Cola o valor apresentado em `APP_KEY` no `.env` da raiz e arranca os serviços:

```bash
docker compose up --build --wait
```

| Serviço | Endereço local |
|---|---|
| Frontend | [http://localhost:3000](http://localhost:3000) |
| Swagger UI | [http://localhost:3333/docs](http://localhost:3333/docs) |
| Especificação OpenAPI | [http://localhost:3333/openapi.json](http://localhost:3333/openapi.json) |
| PostgreSQL | `localhost:5435` |

O Compose aplica as migrações antes de iniciar o backend. `docker compose down` pára os serviços e mantém os dados no volume `postgres_data`. O MVP tem uma migração por tabela; quem ainda usa uma base local descartável com o histórico anterior pode recriá-la para adoptar as novas migrações. [Migrações e volume local](docs/backend-mvp.md#migrações-e-volume-local)

Se uma porta local estiver ocupada, ajusta `BACKEND_PORT`, `FRONTEND_PORT` ou `POSTGRES_PORT` no `.env` da raiz. Se já tiveres um volume PostgreSQL deste projecto, indica no `.env` o utilizador, a base e a palavra-passe usados na sua criação.

Para trabalhar apenas no backend, usa `docker compose up --build --wait backend`. Para sincronizar alterações no código do backend durante o desenvolvimento, usa `docker compose up --build --watch backend`.

```bash
docker compose ps
docker compose logs --tail=50 backend postgres
docker compose exec backend node ace migration:status
docker compose exec backend node ace migration:run
```

O último comando aplica novas migrações durante o desenvolvimento. Se estiveres a usar o modo `--watch`, copia para o repositório o esquema gerado pelo Lucid depois de aplicar uma migração nova:

```bash
docker compose cp backend:/app/database/schema.ts ./src/backend/database/schema.ts
```

### Executar o backend fora do Docker

Com Node.js 24 e npm 11 ou superior, podes manter apenas o PostgreSQL no Docker. Cria o `.env` da raiz como indicado acima. A chave desta execução fica em `src/backend/.env`.

```bash
docker compose up --wait postgres
cd src/backend
cp .env.example .env
npm ci
node ace generate:key
node ace migration:run
npm run dev
```

Se alteraste as credenciais ou a porta publicada do PostgreSQL no `.env` da raiz, replica esses valores em `src/backend/.env`.

Usa `SWAGGER_ENABLED=false` para desactivar as rotas de documentação. O Swagger fica desactivado por omissão quando `NODE_ENV=production`.

O estágio `production` do Dockerfile do backend gera a imagem compilada com `docker build -t digital-notebook-backend ./src/backend`. Nesse ambiente, indica `HOST=0.0.0.0` e os restantes valores de execução com base em `src/backend/.env.example`. Aplica as migrações no ambiente de destino com `node ace migration:run --force` antes de iniciar o servidor.

### Pré-requisitos

Todos os membros devem instalar:

- Git
- Node.js 20.9 ou superior
- pnpm 12.16.1

O pnpm pode ser activado com Corepack:

```bash
corepack enable
corepack prepare pnpm@12.16.1 --activate
```

Verifique a instalação:

```bash
node --version
pnpm --version
git --version
```

### Execução local

1. Clone o repositório:

```bash
git clone https://github.com/isptec007/Digital_Notebook.git
cd Digital_Notebook
```

2. Instale as dependências do frontend:

```bash
cd src/front
pnpm install --frozen-lockfile
```

O comando `--frozen-lockfile` usa exactamente as versões registradas em `pnpm-lock.yaml`.

3. Inicie o servidor de desenvolvimento:

```bash
pnpm dev
```

4. Abra `http://localhost:3000` no navegador.

O servidor recarrega automaticamente quando os ficheiros são alterados.

### Comandos do frontend

Execute estes comandos dentro da pasta `src/front`:

| Comando | Finalidade |
|---|---|
| `pnpm install --frozen-lockfile` | Instalar as dependências registadas no lockfile |
| `pnpm dev` | Executar a aplicação em modo desenvolvimento |
| `pnpm lint` | Verificar erros e problemas de estilo |
| `pnpm build` | Gerar e validar a versão de produção |
| `pnpm start` | Executar localmente a versão já compilada |

### Configuração de ambiente

O frontend não exige variáveis de ambiente para iniciar. Para executar os serviços com Docker, cria o `.env` da raiz com base em `.env.example`. Não devem ser submetidos ao Git ficheiros locais de ambiente, segredos ou credenciais.

## Manual do utilizador

O manual será actualizado à medida que os módulos do MVP forem disponibilizados, incluindo instruções de acesso e utilização das funcionalidades.

## Relatório de testes

Os testes cobrem o contrato OpenAPI, a autenticação e o fluxo de turmas, alunos, ocorrências, medidas e histórico. As instruções incluem a criação de uma base PostgreSQL de teste. [Executar as verificações](docs/backend-mvp.md#verificação)

Todos os dados pessoais utilizados nos testes e demonstrações devem ser fictícios.

## Gestão do projecto

O desenvolvimento segue Scrum e Kanban, com cinco Sprints de quatro dias reais. A equipa utiliza Git e GitHub para versionamento, colaboração e revisão de código.

- [Documento de requisitos](docs/requisitos.md)
- [Processo de trabalho](processo.md)
- [Registos das Sprints](sprints/)
- GitHub Projects: [\[Adicionar URL do quadro\]](https://github.com/orgs/isptec007/projects/3)
- Repositório: [\[Adicionar URL do repositório\]](https://github.com/isptec007/Digital_Notebook)

## Modelação da base de dados

- [Modelo conceptual revisto](docs/modelagem/modelo-conceitual-revisto.svg)
- [Modelo lógico revisto do MVP](docs/modelagem/modelo-logico-mvp.svg)
- [Implementação do backend do MVP](docs/backend-mvp.md)
- [Esboço conceptual original](docs/modelagem/modelo-conceitual.jpg)
- [Modelo lógico anterior](docs/modelagem/modelo-logico%20%282%29.jpg)

## Equipa

- Turma: M3
- Product Owner: Delfina Ramos
- Scrum Master: Gustavo Guenge
- Developers: Evandro Eusébio, Arquimedes Alexandre

**Disciplina:** Engenharia de Software I — Lab #02  
**Instituição:** ISPTEC — 2026/2027  
**Prazo de entrega:** 13 de Dezembro de 2026, às 23h59.
