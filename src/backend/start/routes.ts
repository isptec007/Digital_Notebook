import env from '#start/env'
import router from '@adonisjs/core/services/router'
import { middleware } from '#start/kernel'
const UsersController = () => import('#controllers/users_controller')
const AuthController = () => import('#controllers/auth_controller')
const CoordenadoresController = () => import('#controllers/coordenadores_controller')
const PessoasController = () => import('#controllers/pessoas_controller')
const AlunosController = () => import('#controllers/alunos_controller')
const FuncionariosController = () => import('#controllers/funcionarios_controller')
const EncarregadosController = () => import('#controllers/encarregados_controller')
const CursosController = () => import('#controllers/cursos_controller')
const TurmasController = () => import('#controllers/turmas_controller')
const TurnosController = () => import('#controllers/turnos_controller')
const MatriculasController = () => import('#controllers/matriculas_controller')
const OcorrenciasController = () => import('#controllers/ocorrencias_controller')
const TestemunhosController = () => import('#controllers/testemunhos_controller')
const ParticipacoesController = () => import('#controllers/participacoes_controller')

if (env.get('SWAGGER_ENABLED', env.get('NODE_ENV') !== 'production')) {
  await import('#start/swagger')
}

const api = router.group(() => {
  router
    .group(() => {
      router.post('/login', [AuthController, 'login'])
      router
        .group(() => {
          router.post('/logout', [AuthController, 'logout'])
          router.get('/me', [AuthController, 'me'])
        })
        .use(middleware.auth())
    })
    .prefix('/auth')

  router.post('/users', [UsersController, 'store'])

  router
    .group(() => {
      router.get('/users/me', [UsersController, 'me'])
      router.patch('/users/me', [UsersController, 'updateMe'])
    })
    .use(middleware.auth())

  router
    .group(() => {
      router.get('/users', [UsersController, 'index'])
      router.get('/users/:id', [UsersController, 'show'])
      router.put('/users/:id', [UsersController, 'update'])
      router.delete('/users/:id', [UsersController, 'destroy'])
    })
    .use(middleware.auth())
    .use(middleware.admin())

  router
    .group(() => {
      router.get('/', [PessoasController, 'index'])
      router.post('/', [PessoasController, 'store'])
      router.group(() => {
        router.get('/:id', [PessoasController, 'show'])
        router.put('/:id', [PessoasController, 'update'])
        router.delete('/:id', [PessoasController, 'destroy'])
      })
    })
    .prefix('/pessoas')
    .use(middleware.auth())
    .use(middleware.coordinator())

  router
    .group(() => {
      router.get('/', [AlunosController, 'index'])
      router.post('/', [AlunosController, 'store'])
      router.group(() => {
        router.get('/:id', [AlunosController, 'show'])
        router.put('/:id', [AlunosController, 'update'])
        router.delete('/:id', [AlunosController, 'destroy'])
      })
    })
    .prefix('/alunos')
    .use(middleware.auth())
    .use(middleware.coordinator())

  router
    .group(() => {
      router.get('/', [TurmasController, 'index'])
      router.post('/', [TurmasController, 'store'])
      router.group(() => {
        router.get('/:id_turma/turnos', [TurmasController, 'indexTurnos'])
        router.post('/:id_turma/turnos', [TurmasController, 'storeTurno'])
        router.delete('/:id_turma/turnos/:id_turno', [TurmasController, 'destroyTurno'])
        router.get('/:id', [TurmasController, 'show'])
        router.put('/:id', [TurmasController, 'update'])
        router.delete('/:id', [TurmasController, 'destroy'])
      })
    })
    .prefix('/turmas')
    .use(middleware.auth())
    .use(middleware.coordinator())

  router
    .group(() => {
      router.get('/', [FuncionariosController, 'index'])
      router.post('/', [FuncionariosController, 'store'])
      router.group(() => {
        router.get('/:id', [FuncionariosController, 'show'])
        router.put('/:id', [FuncionariosController, 'update'])
        router.delete('/:id', [FuncionariosController, 'destroy'])
      })
    })
    .prefix('/funcionarios')
    .use(middleware.auth())
    .use(middleware.coordinator())

  router
    .group(() => {
      router.get('/', [EncarregadosController, 'index'])
      router.post('/', [EncarregadosController, 'store'])
      router.group(() => {
        router.get('/:id', [EncarregadosController, 'show'])
        router.put('/:id', [EncarregadosController, 'update'])
        router.delete('/:id', [EncarregadosController, 'destroy'])
      })
    })
    .prefix('/encarregados')
    .use(middleware.auth())
    .use(middleware.coordinator())

  router
    .group(() => {
      router.get('/', [CursosController, 'index'])
      router.post('/', [CursosController, 'store'])
      router.group(() => {
        router.get('/:id', [CursosController, 'show'])
        router.put('/:id', [CursosController, 'update'])
        router.delete('/:id', [CursosController, 'destroy'])
      })
    })
    .prefix('/cursos')
    .use(middleware.auth())
    .use(middleware.coordinator())

  router
    .group(() => {
      router.get('/', [TurnosController, 'index'])
      router.post('/', [TurnosController, 'store'])
      router.group(() => {
        router.get('/:id', [TurnosController, 'show'])
        router.put('/:id', [TurnosController, 'update'])
        router.delete('/:id', [TurnosController, 'destroy'])
      })
    })
    .prefix('/turnos')
    .use(middleware.auth())
    .use(middleware.coordinator())

  router
    .group(() => {
      router.get('/', [MatriculasController, 'index'])
      router.post('/', [MatriculasController, 'store'])
      router.group(() => {
        router.get('/:id', [MatriculasController, 'show'])
        router.put('/:id', [MatriculasController, 'update'])
        router.delete('/:id', [MatriculasController, 'destroy'])
      })
    })
    .prefix('/matriculas')
    .use(middleware.auth())
    .use(middleware.coordinator())

  router
    .group(() => {
      router.get('/', [OcorrenciasController, 'index'])
      router.post('/', [OcorrenciasController, 'store'])
      router.group(() => {
        router.get('/:id', [OcorrenciasController, 'show'])
        router.put('/:id', [OcorrenciasController, 'update'])
        router.delete('/:id', [OcorrenciasController, 'destroy'])
      })
    })
    .prefix('/ocorrencias')
    .use(middleware.auth())
    .use(middleware.coordinator())

  router
    .group(() => {
      router.get('/', [TestemunhosController, 'index'])
      router.post('/', [TestemunhosController, 'store'])
      router.group(() => {
        router.get('/:id', [TestemunhosController, 'show'])
        router.put('/:id', [TestemunhosController, 'update'])
        router.delete('/:id', [TestemunhosController, 'destroy'])
      })
    })
    .prefix('/testemunhos')
    .use(middleware.auth())
    .use(middleware.coordinator())

  router
    .group(() => {
      router.get('/', [ParticipacoesController, 'index'])
      router.post('/', [ParticipacoesController, 'store'])
      router.group(() => {
        router.get('/:id_ocorrencia/:id_pessoa', [ParticipacoesController, 'show'])
        router.delete('/:id_ocorrencia/:id_pessoa', [ParticipacoesController, 'destroy'])
      })
    })
    .prefix('/participacoes')
    .use(middleware.auth())
    .use(middleware.coordinator())

  router
    .group(() => {
      router.patch('/:id_usuario/role', [UsersController, 'updateRole'])
    })
    .prefix('/admin/users')
    .use(middleware.auth())
    .use(middleware.admin())

  router
    .group(() => {
      router.get('/', [CoordenadoresController, 'index'])
      router.post('/', [CoordenadoresController, 'store'])
      router.get('/:id_usuario', [CoordenadoresController, 'show'])
      router.put('/:id_usuario', [CoordenadoresController, 'update'])
      router.delete('/:id_usuario', [CoordenadoresController, 'destroy'])
    })
    .prefix('/coordenadores')
    .use(middleware.auth())
    .use(middleware.admin())
})
api.prefix('/api/v1')
