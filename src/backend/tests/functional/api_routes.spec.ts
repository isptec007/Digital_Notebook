import { test } from '@japa/runner'

test.group('Rotas da API', () => {
  test('exige autenticação nos módulos de dados', async ({ client }) => {
    for (const path of [
      '/api/v1/users',
      '/api/v1/coordenadores',
      '/api/v1/pessoas',
      '/api/v1/alunos',
      '/api/v1/funcionarios',
      '/api/v1/encarregados',
      '/api/v1/cursos',
      '/api/v1/turmas',
      '/api/v1/turnos',
      '/api/v1/matriculas',
      '/api/v1/ocorrencias',
      '/api/v1/testemunhos',
      '/api/v1/participacoes',
    ]) {
      const response = await client.get(path)
      response.assertStatus(401)
    }
  })

  test('valida o pedido de login antes de procurar credenciais', async ({ client }) => {
    const response = await client.post('/api/v1/auth/login').json({})
    response.assertStatus(422)
  })

  test('mantém o registo público mas rejeita dados incompletos', async ({ client }) => {
    const response = await client.post('/api/v1/users').json({})
    response.assertStatus(422)
  })
})
