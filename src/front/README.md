# Frontend — Caderneta Digital

Frontend da Caderneta Digital do Coordenador de Turno. Esta aplicação apresenta as interfaces do MVP para autenticação, gestão de turmas e alunos, ocorrências escolares e relatórios.

## Tecnologias

- Next.js 16.4.6
- React 19.3.0
- TypeScript 5
- Tailwind CSS 4.3.3
- pnpm 12.16.1
- ESLint 9

## Pré-requisitos

- Git
- Node.js 20.9.0 ou superior
- pnpm 12.16.1

Para activar a versão do pnpm utilizada pelo projecto:

```bash
corepack enable
corepack prepare pnpm@12.16.1 --activate
```

Confirme as ferramentas instaladas:

```bash
node --version
pnpm --version
git --version
```

## Instalação

Na raiz do repositório:

```bash
git clone https://github.com/isptec007/Digital_Notebook.git
cd Digital_Notebook/src/front
pnpm install --frozen-lockfile
```

Se o projecto já tiver sido clonado, execute apenas:

```bash
cd Digital_Notebook/src/front
pnpm install --frozen-lockfile
```

O frontend deve ser executado a partir desta pasta porque é nela que existem o `package.json` e o `pnpm-lock.yaml`.

## Executar em desenvolvimento

```bash
pnpm dev
```

A aplicação estará disponível em `http://localhost:3000`.

O servidor é actualizado automaticamente após alterações aos ficheiros da pasta `app`.

## Comandos disponíveis

| Comando | Descrição |
|---|---|
| `pnpm dev` | Inicia o servidor de desenvolvimento |
| `pnpm lint` | Executa o ESLint |
| `pnpm build` | Compila e valida a aplicação para produção |
| `pnpm start` | Inicia a versão compilada localmente |

Depois de `pnpm build`, execute `pnpm start` para testar o resultado de produção.

## Estrutura principal

```text
src/front/
├── app/                 # Páginas e layouts do App Router
├── public/              # Ficheiros estáticos
├── next.config.ts       # Configuração do Next.js
├── package.json         # Dependências e scripts
├── pnpm-lock.yaml       # Versões exactas das dependências
└── tsconfig.json        # Configuração do TypeScript
```

## Variáveis de ambiente

Neste estado do projecto, o frontend inicia sem configuração adicional. Caso o backend seja integrado e necessite de uma API, a configuração local deverá ser adicionada a um ficheiro `src/front/.env.local`. Não partilhe ou versione secrets nesse ficheiro.

## Backend

Ainda não existe uma implementação em `src/back/`. A tecnologia do backend ainda não foi definida pela equipa. Enquanto a API não estiver disponível, o frontend funciona apenas com os recursos implementados no repositório.
