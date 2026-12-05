import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import app from '@adonisjs/core/services/app'
import router from '@adonisjs/core/services/router'
import swaggerUi from 'swagger-ui-dist'
import document from '#config/openapi'

const assetsDirectory = swaggerUi.getAbsoluteFSPath()

router.get('/openapi.json', () => document).as('docs.openapi')

router.get('/openapi.yaml', async ({ response }) => {
  const specification = await readFile(app.makePath('openapi.yaml'), 'utf-8')
  return response
    .header('content-type', 'application/yaml; charset=utf-8')
    .send(specification)
}).as('docs.openapi_yaml')

router
  .get('/docs', ({ response }) => {
    response.type('html')
    return `<!doctype html>
<html lang="pt">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Caderneta Digital | Swagger UI</title>
    <link rel="stylesheet" href="/docs/swagger-ui.css">
  </head>
  <body>
    <div id="swagger-ui"></div>
    <script src="/docs/swagger-ui-bundle.js"></script>
    <script>
      SwaggerUIBundle({ url: '/openapi.yaml', dom_id: '#swagger-ui', validatorUrl: null })
    </script>
  </body>
</html>`
  })
  .as('docs.ui')

// Servir apenas os ficheiros que a interface utiliza.
router.get('/docs/swagger-ui.css', ({ response }) => {
  response.download(join(assetsDirectory, 'swagger-ui.css'))
})

router.get('/docs/swagger-ui-bundle.js', ({ response }) => {
  response.download(join(assetsDirectory, 'swagger-ui-bundle.js'))
})
