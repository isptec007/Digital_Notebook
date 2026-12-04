import { join } from 'node:path'
import router from '@adonisjs/core/services/router'
import swaggerUi from 'swagger-ui-dist'
import document from '#config/openapi'

const assetsDirectory = swaggerUi.getAbsoluteFSPath()

router.get('/openapi.json', () => document).as('docs.openapi')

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
      SwaggerUIBundle({ url: '/openapi.json', dom_id: '#swagger-ui', validatorUrl: null })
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
