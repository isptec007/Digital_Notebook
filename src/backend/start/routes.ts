import env from '#start/env'
import router from '@adonisjs/core/services/router'
import { middleware } from '#start/kernel'

const AuthController = () => import('#controllers/auth_controller')
const TurmasController = () => import('#controllers/turmas_controller')
const AlunosController = () => import('#controllers/alunos_controller')
const OcorrenciasController = () => import('#controllers/ocorrencias_controller')
const MedidasController = () => import('#controllers/medidas_controller')
const VisaoGeralController = () => import('#controllers/visao_geral_controller')

router.where('id', router.matchers.number())
router.where('medida_id', router.matchers.number())

if (env.get('SWAGGER_ENABLED', env.get('NODE_ENV') !== 'production')) {
  await import('#start/swagger')
}

router
  .group(() => {
    router.post('/auth/login', [AuthController, 'login'])
    router.post('/auth/signup', [AuthController, 'signup'])
    router.post('/auth/logout', [AuthController, 'logout']).use(middleware.auth())
    router.get('/auth/me', [AuthController, 'me']).use(middleware.auth())

    router
      .group(() => {
        router.get('/visao-geral', [VisaoGeralController, 'show'])
        router.resource('turmas', TurmasController).only(['index', 'store', 'show', 'update'])
        router.get('/alunos/:id/historico', [AlunosController, 'historico'])
        router.resource('alunos', AlunosController).only(['index', 'store', 'show', 'update'])
        router
          .resource('ocorrencias', OcorrenciasController)
          .only(['index', 'store', 'show', 'update'])

        router.get('/ocorrencias/:id/medidas', [MedidasController, 'index'])
        router.post('/ocorrencias/:id/medidas', [MedidasController, 'store'])
        router.put('/ocorrencias/:id/medidas/:medida_id', [MedidasController, 'update'])
      })
      .use(middleware.auth())
      .use(middleware.coordinator())
  })
  .prefix('/api/v1')
