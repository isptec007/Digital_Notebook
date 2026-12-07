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

Ainda não existe uma implementação de backend no repositório. Por isso, a linguagem, framework, API e base de dados devem ser definidos pela equipa antes da integração.

O backend deverá ser criado em `src/back/` e a aplicação será considerada integrada quando o frontend passar a consumir os seus endpoints para autenticação, turmas, alunos e ocorrências.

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

Atualmente o frontend não exige variáveis de ambiente para iniciar. Caso o backend passe a exigir configuração, cada membro deverá criar o ficheiro local `.env.local` em `src/front/` com base em um `.env.example` fornecido pela equipa. Não devem ser submetidos ao Git ficheiros `.env.local`, segredos ou credenciais.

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

## Equipa

- Turma: M3
- Product Owner: Delfina Ramos
- Scrum Master: Gustavo Guenge
- Developers: Evandro Eusébio, Arquimedes Alexandre

**Disciplina:** Engenharia de Software I — Lab #02  
**Instituição:** ISPTEC — 2026/2027  
**Prazo de entrega:** 13 de Dezembro de 2026, às 23h59.
