# Integração do frontend com a API

## Fluxo da sessão

O navegador comunica com `/api/caderneta/*` no Next.js. O servidor do frontend encaminha as rotas do MVP para `/api/v1/*` no AdonisJS. O login guarda o token num cookie `HttpOnly`, `SameSite=Lax` e com `Secure` em HTTPS. O frontend envia o token ao AdonisJS no cabeçalho `Authorization`, do lado do servidor. Ao terminar a sessão, o AdonisJS revoga o token e o Next.js remove o cookie.

A área de trabalho consulta `/auth/me` para identificar a conta. O backend continua a decidir as permissões. Os coordenadores activos acedem aos módulos académicos, e a conta de administrador pode iniciar sessão e consultar o seu perfil.

## Dados e contratos

- A visão geral usa `GET /visao-geral` para os totais e as quatro ocorrências mais recentes. As listas de turmas e ocorrências incluem as contagens necessárias à interface.
- As listas de alunos e ocorrências usam os filtros e a paginação do backend. O detalhe do aluno e o histórico têm consultas próprias. O histórico inclui a turma à data do facto e as medidas individuais.
- Os formulários aguardam a resposta da API antes de confirmar a gravação. Erros de validação e conflito mantêm os valores introduzidos. Os pedidos de pesquisa anteriores são cancelados quando os filtros mudam.

O PostgreSQL é a fonte dos registos. Os dados fictícios do antigo protótipo eram guardados no navegador e não são importados. [Contrato OpenAPI](../../src/backend/openapi.yaml)

## Executar com Docker

A partir da raiz, com o `.env` do projecto configurado:

```bash
docker compose up --build --wait frontend
docker compose exec backend node ace db:seed --files database/seeders/mvp_seeder.ts
```

Abre `http://localhost:3000` ou a porta definida em `FRONTEND_PORT`. Para experimentar com dados fictícios, entra com `antonio.joaquim@example.test` e a palavra-passe `demo-notebook-2026`. O seeder repõe as credenciais das contas fictícias nas execuções em desenvolvimento e teste.

No Docker, `API_BACKEND_URL` é `http://backend:3333`. Fora do Docker, o frontend usa `http://127.0.0.1:3333` por omissão. Define `API_BACKEND_URL` no ambiente do Next.js se a API estiver noutro endereço. [Configuração local do projecto](../../README.md)

## Testes de integração

Os testes Playwright criam turmas, alunos, ocorrências e medidas. Usa uma base dedicada. A partir da raiz, cria a base uma vez, arranca uma instância de teste da API e prepara os dados fictícios:

```bash
docker compose up --wait postgres
docker compose exec postgres sh -c 'createdb -U "$POSTGRES_USER" digital_notebook_test'
docker compose run -d --rm --no-deps --name lukaya-api-teste -p 127.0.0.1:15385:3333 -e DB_DATABASE=digital_notebook_test backend
docker exec lukaya-api-teste node ace db:seed --files database/seeders/mvp_seeder.ts
```

Em `src/front`:

```bash
pnpm install --frozen-lockfile
pnpm exec playwright install chromium
pnpm build
pnpm test
```

O Playwright usa `http://127.0.0.1:15385` como API de teste. Se usares outra porta, indica-a em `TEST_BACKEND_URL`. No fim, termina a instância de teste com `docker stop lukaya-api-teste`. Para executar a suíte Japa do backend, usa outra base de teste. [Verificação do backend](../backend-mvp.md#verificação)
