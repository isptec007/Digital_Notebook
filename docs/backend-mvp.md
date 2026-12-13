# Implementação do backend do MVP

O backend usa os modelos Lucid da Caderneta e valida os pedidos com VineJS. O contrato OpenAPI em YAML também é servido em JSON. [Modelo lógico](modelagem/modelo-logico-mvp.svg) · [Validação AdonisJS](https://docs.adonisjs.com/guides/basics/validation) · [Migrações Lucid](https://lucid.adonisjs.com/docs/migrations)

## Fluxo disponível

| Área | Rotas sob `/api/v1` |
|---|---|
| Visão geral | `GET /visao-geral` |
| Sessão | `POST /auth/signup`, `POST /auth/login`, `GET /auth/me`, `POST /auth/logout` |
| Turmas e alunos | `GET/POST /turmas`, `GET/PUT /turmas/{id}`, `GET/POST /alunos`, `GET/PUT /alunos/{id}` |
| Ocorrências | `GET/POST /ocorrencias`, `GET/PUT /ocorrencias/{id}` |
| Medidas e histórico | `GET/POST /ocorrencias/{id}/medidas`, `PUT /ocorrencias/{id}/medidas/{medida_id}`, `GET /alunos/{id}/historico` |

Os módulos académicos exigem um coordenador activo. A inscrição de coordenadores usa um convite configurado pela instituição. [Configuração da inscrição](implementacao/integracao-frontend-api.md#inscrição-de-coordenadores) Para experimentar o fluxo no ambiente local, executa o seeder fictício.

```bash
docker compose exec backend node ace db:seed --files database/seeders/mvp_seeder.ts
```

As contas `antonio.joaquim@example.test` e `admin@example.test` usam a palavra-passe fictícia `demo-notebook-2026`. Consulta os pedidos e respostas no [Swagger local](http://localhost:3333/docs).

O coordenador pode registar uma ocorrência com zero ou vários alunos. Ao editar, omitir `alunos` mantém os envolvidos e enviar uma lista substitui as associações que podem ser alteradas. A base bloqueia a remoção de um envolvimento com medidas. Cada aluno pode receber várias medidas nessa ocorrência.

O filtro de ocorrências usa a turma à data do facto. Ao associar um aluno, o sistema usa a turma actual por omissão. Para um facto anterior a uma transferência, indica `turma_id_na_ocorrencia` com a turma conhecida nessa data. A pesquisa de alunos usa a turma actual.

`GET /api/v1/alunos/{id}` devolve a ficha e a turma actual. Usa `GET /api/v1/alunos?numero_processo=P-001` para procurar o número de processo exacto, ou `?pesquisa=P-00` para uma pesquisa parcial por nome ou número de processo.

## Migrações e volume local

O esquema do MVP tem sete migrações, uma por tabela, pela ordem das dependências.

1. `users`
2. `auth_access_tokens`
3. `turmas`
4. `alunos`
5. `ocorrencias`
6. `ocorrencia_aluno`
7. `medidas`

Se a tua base local tiver dados descartáveis e ainda usar o histórico anterior, executa os comandos abaixo uma vez, a partir da raiz. **A remoção do volume apaga os dados locais desse PostgreSQL.** Exporta primeiro os dados que precisares de guardar.

```bash
docker compose down --volumes
docker compose up --build --wait backend
docker compose exec backend node ace db:seed --files database/seeders/mvp_seeder.ts
```

## Verificação

Para testar com uma base nova no PostgreSQL do Compose, cria `digital_notebook_test` uma vez e executa as migrações antes dos testes.

```bash
docker compose up --wait postgres
docker compose exec postgres sh -c 'createdb -U "$POSTGRES_USER" digital_notebook_test'
docker compose run --build --rm --no-deps -e DB_DATABASE=digital_notebook_test backend node ace migration:run
docker compose run --rm --no-deps -e DB_DATABASE=digital_notebook_test -e SWAGGER_ENABLED=true backend npm test
docker compose run --rm --no-deps backend npm run lint
docker compose run --rm --no-deps backend npm run typecheck
docker compose run --rm --no-deps backend npm run build
```

Os cenários de integração verificam login, permissões, autoria, duplicados, transferência de turma, medidas individuais e protecção do histórico. Cada teste de integração usa uma transacção revertida no fim.
