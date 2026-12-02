import env from '#start/env'

if (env.get('SWAGGER_ENABLED', env.get('NODE_ENV') !== 'production')) {
  await import('#start/swagger')
}


// As rotas dos módulos do MVP serão registadas sob /api/v1.
