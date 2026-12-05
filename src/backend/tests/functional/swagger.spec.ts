import { test } from '@japa/runner'
import type { OpenAPIV3_1 } from 'openapi-types'
import env from '#start/env'

const swaggerEnabled = env.get(
  'SWAGGER_ENABLED',
  env.get('NODE_ENV') !== 'production'
)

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
    yaml.assertTextIncludes('/coordenadores')
    yaml.assertTextIncludes('COORDENADOR')

    const spec = await client.get('/openapi.json')
    spec.assertStatus(200)
    assert.match(spec.header('content-type') ?? '', /application\/json/)
    const document = spec.body() as OpenAPIV3_1.Document
    assert.match(document.openapi, /^3\.1\./)
    assert.deepEqual(document.servers, [{ url: '/api/v1' }])
    assert.deepEqual(document.paths, {})

    const sampleSignup = await client.post('/api/v1/auth/signup')
    sampleSignup.assertStatus(404)
  })
})
