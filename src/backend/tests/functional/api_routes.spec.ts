import { test } from '@japa/runner'

test.group('Rotas da API', () => {
  test('exige autenticação nos módulos do MVP', async ({ client }) => {
    for (const path of [
      '/api/v1/alunos',
      '/api/v1/alunos/1/historico',
      '/api/v1/turmas',
      '/api/v1/ocorrencias',
      '/api/v1/ocorrencias/1/medidas',
    ]) {
      const response = await client.get(path)
      response.assertStatus(401)
    }
  })

  test('rejeita login e inscrição incompletos e mantém as contas fora de um CRUD público', async ({
    client,
  }) => {
    const login = await client.post('/api/v1/auth/login')
    login.assertStatus(422)
    const signup = await client.post('/api/v1/auth/signup')
    signup.assertStatus(422)
    const cadastro = await client.post('/api/v1/users').json({})
    cadastro.assertStatus(404)
  })
})
