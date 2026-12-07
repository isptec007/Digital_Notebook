import { test } from '@japa/runner'
import type { OpenAPIV3 } from 'openapi-types'
import { parse } from 'yaml'
import env from '#start/env'

const swaggerEnabled = env.get('SWAGGER_ENABLED', env.get('NODE_ENV') !== 'production')

test.group('Documentação da API', () => {
  test('serve a interface do Swagger e os ficheiros locais', async ({ client, assert }) => {
    const page = await client.get('/docs').header('accept', 'text/html')
    if (!swaggerEnabled) {
      page.assertStatus(404)
      return
    }

    page.assertStatus(200)
    assert.match(page.header('content-type') ?? '', /text\/html/)
    page.assertTextIncludes('SwaggerUIBundle')
    page.assertTextIncludes('/openapi.yaml')

    const css = await client.get('/docs/swagger-ui.css')
    css.assertStatus(200)
    assert.match(css.header('content-type') ?? '', /text\/css/)

    const bundle = await client.get('/docs/swagger-ui-bundle.js')
    bundle.assertStatus(200)
    assert.match(bundle.header('content-type') ?? '', /javascript/)
  })

  test('serve a especificação implementada em YAML', async ({ client, assert }) => {
    if (!swaggerEnabled) {
      const disabledSpec = await client.get('/openapi.yaml')
      disabledSpec.assertStatus(404)
      return
    }

    const yaml = await client.get('/openapi.yaml')
    yaml.assertStatus(200)
    assert.match(yaml.header('content-type') ?? '', /application\/yaml/)
    yaml.assertTextIncludes('/alunos/{id}/historico')
    yaml.assertTextIncludes('/ocorrencias/{id}/medidas')

    const spec = await client.get('/openapi.json')
    spec.assertStatus(200)
    assert.match(spec.header('content-type') ?? '', /application\/json/)
    const document = spec.body() as OpenAPIV3.Document
    assert.deepEqual(document, parse(yaml.text()))
    assert.equal(document.openapi, '3.0.3')
    assert.deepEqual(document.servers, [{ url: '/api/v1' }])
    assert.property(document.paths ?? {}, '/ocorrencias/{id}/medidas')

    const sampleSignup = await client.post('/api/v1/auth/signup')
    sampleSignup.assertStatus(404)
  })
})
