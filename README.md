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

O backend usa AdonisJS 7, TypeScript e Lucid com PostgreSQL 17. A autenticação, os perfis, as turmas, os alunos, as ocorrências, as medidas e o histórico serão implementados nas tarefas do MVP.

### Executar com Docker

Instala o Docker com o plugin Compose. Usa Compose 2.32 ou superior se quiseres activar o modo de desenvolvimento com `--watch`. Na primeira execução, o Docker descarrega as imagens e as dependências.

Na raiz do repositório, cria o ficheiro de configuração e gera uma chave local com o Ace.

```bash
cp .env.example .env
docker compose run --build --rm --no-deps backend node ace generate:key --show
```

Cola o valor apresentado em `APP_KEY` no `.env` da raiz e arranca os serviços.

```bash
docker compose up --build --wait
```

| Serviço | Endereço local |
|---|---|
| Frontend | [http://localhost:3000](http://localhost:3000) |
| Swagger UI | [http://localhost:3333/docs](http://localhost:3333/docs) |
| Especificação OpenAPI | [http://localhost:3333/openapi.json](http://localhost:3333/openapi.json) |
| PostgreSQL | `localhost:5435` |

Para trabalhar apenas no backend, usa `docker compose up --build --wait backend`. Para sincronizar alterações no código do backend durante o desenvolvimento, usa `docker compose up --build --watch backend`.

O Compose espera pelo PostgreSQL e o backend aplica as migrações antes de iniciar o servidor. `docker compose down` pára os serviços e mantém os dados no volume `postgres_data`.

Se uma porta local estiver ocupada, ajusta `BACKEND_PORT`, `FRONTEND_PORT` ou `POSTGRES_PORT` no `.env` da raiz e volta a subir os serviços com `--build`. Se já tiveres um volume PostgreSQL deste projecto, indica no `.env` o utilizador, a base e a palavra-passe usados na sua criação.

```bash
docker compose ps
docker compose logs --tail=50 backend postgres
docker compose exec backend node ace migration:status
docker compose exec backend node ace migration:run
```

O último comando aplica novas migrações durante o desenvolvimento. Se estiveres a usar o modo `--watch`, copia para o repositório o esquema gerado pelo Lucid depois de aplicar uma migração nova.

```bash
docker compose cp backend:/app/database/schema.ts ./src/backend/database/schema.ts
```

### Executar o backend fora do Docker

Com Node.js 24 e npm 11 ou superior, podes manter apenas o PostgreSQL no Docker. Cria o `.env` da raiz como indicado acima para iniciar o PostgreSQL. A chave desta execução fica em `src/backend/.env`.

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

### Rotas e documentação

Regista as futuras rotas do MVP em `src/backend/start/routes.ts` sob `/api/v1`. Mantém o contrato correspondente em `src/backend/config/openapi.ts`, com caminhos relativos a esse prefixo. A especificação inicial tem `paths` vazio. O Swagger UI e os seus ficheiros são servidos pelo próprio backend. Usa `SWAGGER_ENABLED=false` para desactivar as rotas de documentação.

O estágio `production` do Dockerfile do backend gera a imagem compilada com `docker build -t digital-notebook-backend ./src/backend`. Nesse ambiente, indica `HOST=0.0.0.0` e os restantes valores de execução com base em `src/backend/.env.example`. Aplica as migrações no ambiente de destino com `node ace migration:run --force` antes de iniciar o servidor. O Swagger fica desactivado por omissão quando `NODE_ENV=production`.

Referências oficiais do ambiente e da documentação da API. [AdonisJS](https://docs.adonisjs.com/deployment), [Lucid](https://lucid.adonisjs.com/docs/configuration), [Docker Compose](https://docs.docker.com/compose/how-tos/startup-order/) e [Swagger UI](https://swagger.io/docs/open-source-tools/swagger-ui/usage/installation/).

## Manual do utilizador

O manual será actualizado à medida que os módulos do MVP forem disponibilizados, incluindo instruções de acesso e utilização das funcionalidades.

## Relatório de testes

Os testes iniciais cobrem a interface Swagger UI, os ficheiros locais, o documento OpenAPI e a ausência da rota de cadastro do starter kit. Executa estes comandos na raiz com o ambiente Docker configurado.

```bash
docker compose run --rm --no-deps -e SWAGGER_ENABLED=true backend npm test
docker compose run --rm --no-deps backend npm run lint
docker compose run --rm --no-deps backend npm run typecheck
docker compose run --rm --no-deps backend npm run build
```

Na verificação inicial, passaram os dois testes funcionais, o lint, a verificação de tipos e a compilação. O Compose iniciou os três serviços com sucesso. O Swagger abriu no Chromium e o histórico das migrações foi preservado após reiniciar o PostgreSQL.

Todos os dados pessoais utilizados nos testes e demonstrações devem ser fictícios.

## Gestão do projecto

O desenvolvimento segue Scrum e Kanban, com cinco Sprints de quatro dias reais. A equipa utiliza Git e GitHub para versionamento, colaboração e revisão de código.

- [Documento de requisitos](docs/requisitos.md)
- [Processo de trabalho](processo.md)
- [Registos das Sprints](sprints/)
- GitHub Projects: [\[Adicionar URL do quadro\]](https://github.com/orgs/isptec007/projects/3)
- Repositório: [\[Adicionar URL do repositório\]](https://github.com/isptec007/Digital_Notebook)

## Modelagem da Base de dados

o projecto utiliza uma base de dados relacional 

o modelo logico encontra se disponivel em:

[Visualizar Modelo Logico](docs/modelagem/modelo-logico%20(2).jpg)
[Visualizar Modelo Logico](docs/modelagem/modelo-conceitual.jpg)

## Equipa

- Turma: M3
- Product Owner: Delfina Ramos
- Scrum Master: Gustavo Guenge
- Developers: Evandro Eusébio, Arquimedes Alexandre

**Disciplina:** Engenharia de Software I — Lab #02  
**Instituição:** ISPTEC — 2026/2027  
**Prazo de entrega:** 13 de Dezembro de 2026, às 23h59.
