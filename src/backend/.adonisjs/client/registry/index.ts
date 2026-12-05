/* eslint-disable prettier/prettier */
import type { AdonisEndpoint } from '@tuyau/core/types'
import type { Registry } from './schema.d.ts'
import type { ApiDefinition } from './tree.d.ts'

export type { Route, Path } from './schema.d.ts'

const placeholder: any = {}

const routes = {
  'auth.login': {
    methods: ["POST"],
    pattern: '/api/v1/auth/login',
    tokens: [[0,"api"],[0,"v1"],[0,"auth"],[0,"login"]],
    types: placeholder as Registry['auth.login']['types'],
  },
  'auth.logout': {
    methods: ["POST"],
    pattern: '/api/v1/auth/logout',
    tokens: [[0,"api"],[0,"v1"],[0,"auth"],[0,"logout"]],
    types: placeholder as Registry['auth.logout']['types'],
  },
  'auth.me': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/auth/me',
    tokens: [[0,"api"],[0,"v1"],[0,"auth"],[0,"me"]],
    types: placeholder as Registry['auth.me']['types'],
  },
  'users.store': {
    methods: ["POST"],
    pattern: '/api/v1/users',
    tokens: [[0,"api"],[0,"v1"],[0,"users"]],
    types: placeholder as Registry['users.store']['types'],
  },
  'users.me': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/users/me',
    tokens: [[0,"api"],[0,"v1"],[0,"users"],[0,"me"]],
    types: placeholder as Registry['users.me']['types'],
  },
  'users.update_me': {
    methods: ["PATCH"],
    pattern: '/api/v1/users/me',
    tokens: [[0,"api"],[0,"v1"],[0,"users"],[0,"me"]],
    types: placeholder as Registry['users.update_me']['types'],
  },
  'users.index': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/users',
    tokens: [[0,"api"],[0,"v1"],[0,"users"]],
    types: placeholder as Registry['users.index']['types'],
  },
  'users.show': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/users/:id',
    tokens: [[0,"api"],[0,"v1"],[0,"users"],[1,"id"]],
    types: placeholder as Registry['users.show']['types'],
  },
  'users.update': {
    methods: ["PUT"],
    pattern: '/api/v1/users/:id',
    tokens: [[0,"api"],[0,"v1"],[0,"users"],[1,"id"]],
    types: placeholder as Registry['users.update']['types'],
  },
  'users.destroy': {
    methods: ["DELETE"],
    pattern: '/api/v1/users/:id',
    tokens: [[0,"api"],[0,"v1"],[0,"users"],[1,"id"]],
    types: placeholder as Registry['users.destroy']['types'],
  },
  'pessoas.index': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/pessoas',
    tokens: [[0,"api"],[0,"v1"],[0,"pessoas"]],
    types: placeholder as Registry['pessoas.index']['types'],
  },
  'pessoas.store': {
    methods: ["POST"],
    pattern: '/api/v1/pessoas',
    tokens: [[0,"api"],[0,"v1"],[0,"pessoas"]],
    types: placeholder as Registry['pessoas.store']['types'],
  },
  'pessoas.show': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/pessoas/:id',
    tokens: [[0,"api"],[0,"v1"],[0,"pessoas"],[1,"id"]],
    types: placeholder as Registry['pessoas.show']['types'],
  },
  'pessoas.update': {
    methods: ["PUT"],
    pattern: '/api/v1/pessoas/:id',
    tokens: [[0,"api"],[0,"v1"],[0,"pessoas"],[1,"id"]],
    types: placeholder as Registry['pessoas.update']['types'],
  },
  'pessoas.destroy': {
    methods: ["DELETE"],
    pattern: '/api/v1/pessoas/:id',
    tokens: [[0,"api"],[0,"v1"],[0,"pessoas"],[1,"id"]],
    types: placeholder as Registry['pessoas.destroy']['types'],
  },
  'alunos.index': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/alunos',
    tokens: [[0,"api"],[0,"v1"],[0,"alunos"]],
    types: placeholder as Registry['alunos.index']['types'],
  },
  'alunos.store': {
    methods: ["POST"],
    pattern: '/api/v1/alunos',
    tokens: [[0,"api"],[0,"v1"],[0,"alunos"]],
    types: placeholder as Registry['alunos.store']['types'],
  },
  'alunos.show': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/alunos/:id',
    tokens: [[0,"api"],[0,"v1"],[0,"alunos"],[1,"id"]],
    types: placeholder as Registry['alunos.show']['types'],
  },
  'alunos.update': {
    methods: ["PUT"],
    pattern: '/api/v1/alunos/:id',
    tokens: [[0,"api"],[0,"v1"],[0,"alunos"],[1,"id"]],
    types: placeholder as Registry['alunos.update']['types'],
  },
  'alunos.destroy': {
    methods: ["DELETE"],
    pattern: '/api/v1/alunos/:id',
    tokens: [[0,"api"],[0,"v1"],[0,"alunos"],[1,"id"]],
    types: placeholder as Registry['alunos.destroy']['types'],
  },
  'turmas.index': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/turmas',
    tokens: [[0,"api"],[0,"v1"],[0,"turmas"]],
    types: placeholder as Registry['turmas.index']['types'],
  },
  'turmas.store': {
    methods: ["POST"],
    pattern: '/api/v1/turmas',
    tokens: [[0,"api"],[0,"v1"],[0,"turmas"]],
    types: placeholder as Registry['turmas.store']['types'],
  },
  'turmas.index_turnos': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/turmas/:id_turma/turnos',
    tokens: [[0,"api"],[0,"v1"],[0,"turmas"],[1,"id_turma"],[0,"turnos"]],
    types: placeholder as Registry['turmas.index_turnos']['types'],
  },
  'turmas.store_turno': {
    methods: ["POST"],
    pattern: '/api/v1/turmas/:id_turma/turnos',
    tokens: [[0,"api"],[0,"v1"],[0,"turmas"],[1,"id_turma"],[0,"turnos"]],
    types: placeholder as Registry['turmas.store_turno']['types'],
  },
  'turmas.destroy_turno': {
    methods: ["DELETE"],
    pattern: '/api/v1/turmas/:id_turma/turnos/:id_turno',
    tokens: [[0,"api"],[0,"v1"],[0,"turmas"],[1,"id_turma"],[0,"turnos"],[1,"id_turno"]],
    types: placeholder as Registry['turmas.destroy_turno']['types'],
  },
  'turmas.show': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/turmas/:id',
    tokens: [[0,"api"],[0,"v1"],[0,"turmas"],[1,"id"]],
    types: placeholder as Registry['turmas.show']['types'],
  },
  'turmas.update': {
    methods: ["PUT"],
    pattern: '/api/v1/turmas/:id',
    tokens: [[0,"api"],[0,"v1"],[0,"turmas"],[1,"id"]],
    types: placeholder as Registry['turmas.update']['types'],
  },
  'turmas.destroy': {
    methods: ["DELETE"],
    pattern: '/api/v1/turmas/:id',
    tokens: [[0,"api"],[0,"v1"],[0,"turmas"],[1,"id"]],
    types: placeholder as Registry['turmas.destroy']['types'],
  },
  'funcionarios.index': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/funcionarios',
    tokens: [[0,"api"],[0,"v1"],[0,"funcionarios"]],
    types: placeholder as Registry['funcionarios.index']['types'],
  },
  'funcionarios.store': {
    methods: ["POST"],
    pattern: '/api/v1/funcionarios',
    tokens: [[0,"api"],[0,"v1"],[0,"funcionarios"]],
    types: placeholder as Registry['funcionarios.store']['types'],
  },
  'funcionarios.show': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/funcionarios/:id',
    tokens: [[0,"api"],[0,"v1"],[0,"funcionarios"],[1,"id"]],
    types: placeholder as Registry['funcionarios.show']['types'],
  },
  'funcionarios.update': {
    methods: ["PUT"],
    pattern: '/api/v1/funcionarios/:id',
    tokens: [[0,"api"],[0,"v1"],[0,"funcionarios"],[1,"id"]],
    types: placeholder as Registry['funcionarios.update']['types'],
  },
  'funcionarios.destroy': {
    methods: ["DELETE"],
    pattern: '/api/v1/funcionarios/:id',
    tokens: [[0,"api"],[0,"v1"],[0,"funcionarios"],[1,"id"]],
    types: placeholder as Registry['funcionarios.destroy']['types'],
  },
  'encarregados.index': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/encarregados',
    tokens: [[0,"api"],[0,"v1"],[0,"encarregados"]],
    types: placeholder as Registry['encarregados.index']['types'],
  },
  'encarregados.store': {
    methods: ["POST"],
    pattern: '/api/v1/encarregados',
    tokens: [[0,"api"],[0,"v1"],[0,"encarregados"]],
    types: placeholder as Registry['encarregados.store']['types'],
  },
  'encarregados.show': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/encarregados/:id',
    tokens: [[0,"api"],[0,"v1"],[0,"encarregados"],[1,"id"]],
    types: placeholder as Registry['encarregados.show']['types'],
  },
  'encarregados.update': {
    methods: ["PUT"],
    pattern: '/api/v1/encarregados/:id',
    tokens: [[0,"api"],[0,"v1"],[0,"encarregados"],[1,"id"]],
    types: placeholder as Registry['encarregados.update']['types'],
  },
  'encarregados.destroy': {
    methods: ["DELETE"],
    pattern: '/api/v1/encarregados/:id',
    tokens: [[0,"api"],[0,"v1"],[0,"encarregados"],[1,"id"]],
    types: placeholder as Registry['encarregados.destroy']['types'],
  },
  'cursos.index': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/cursos',
    tokens: [[0,"api"],[0,"v1"],[0,"cursos"]],
    types: placeholder as Registry['cursos.index']['types'],
  },
  'cursos.store': {
    methods: ["POST"],
    pattern: '/api/v1/cursos',
    tokens: [[0,"api"],[0,"v1"],[0,"cursos"]],
    types: placeholder as Registry['cursos.store']['types'],
  },
  'cursos.show': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/cursos/:id',
    tokens: [[0,"api"],[0,"v1"],[0,"cursos"],[1,"id"]],
    types: placeholder as Registry['cursos.show']['types'],
  },
  'cursos.update': {
    methods: ["PUT"],
    pattern: '/api/v1/cursos/:id',
    tokens: [[0,"api"],[0,"v1"],[0,"cursos"],[1,"id"]],
    types: placeholder as Registry['cursos.update']['types'],
  },
  'cursos.destroy': {
    methods: ["DELETE"],
    pattern: '/api/v1/cursos/:id',
    tokens: [[0,"api"],[0,"v1"],[0,"cursos"],[1,"id"]],
    types: placeholder as Registry['cursos.destroy']['types'],
  },
  'turnos.index': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/turnos',
    tokens: [[0,"api"],[0,"v1"],[0,"turnos"]],
    types: placeholder as Registry['turnos.index']['types'],
  },
  'turnos.store': {
    methods: ["POST"],
    pattern: '/api/v1/turnos',
    tokens: [[0,"api"],[0,"v1"],[0,"turnos"]],
    types: placeholder as Registry['turnos.store']['types'],
  },
  'turnos.show': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/turnos/:id',
    tokens: [[0,"api"],[0,"v1"],[0,"turnos"],[1,"id"]],
    types: placeholder as Registry['turnos.show']['types'],
  },
  'turnos.update': {
    methods: ["PUT"],
    pattern: '/api/v1/turnos/:id',
    tokens: [[0,"api"],[0,"v1"],[0,"turnos"],[1,"id"]],
    types: placeholder as Registry['turnos.update']['types'],
  },
  'turnos.destroy': {
    methods: ["DELETE"],
    pattern: '/api/v1/turnos/:id',
    tokens: [[0,"api"],[0,"v1"],[0,"turnos"],[1,"id"]],
    types: placeholder as Registry['turnos.destroy']['types'],
  },
  'matriculas.index': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/matriculas',
    tokens: [[0,"api"],[0,"v1"],[0,"matriculas"]],
    types: placeholder as Registry['matriculas.index']['types'],
  },
  'matriculas.store': {
    methods: ["POST"],
    pattern: '/api/v1/matriculas',
    tokens: [[0,"api"],[0,"v1"],[0,"matriculas"]],
    types: placeholder as Registry['matriculas.store']['types'],
  },
  'matriculas.show': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/matriculas/:id',
    tokens: [[0,"api"],[0,"v1"],[0,"matriculas"],[1,"id"]],
    types: placeholder as Registry['matriculas.show']['types'],
  },
  'matriculas.update': {
    methods: ["PUT"],
    pattern: '/api/v1/matriculas/:id',
    tokens: [[0,"api"],[0,"v1"],[0,"matriculas"],[1,"id"]],
    types: placeholder as Registry['matriculas.update']['types'],
  },
  'matriculas.destroy': {
    methods: ["DELETE"],
    pattern: '/api/v1/matriculas/:id',
    tokens: [[0,"api"],[0,"v1"],[0,"matriculas"],[1,"id"]],
    types: placeholder as Registry['matriculas.destroy']['types'],
  },
  'ocorrencias.index': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/ocorrencias',
    tokens: [[0,"api"],[0,"v1"],[0,"ocorrencias"]],
    types: placeholder as Registry['ocorrencias.index']['types'],
  },
  'ocorrencias.store': {
    methods: ["POST"],
    pattern: '/api/v1/ocorrencias',
    tokens: [[0,"api"],[0,"v1"],[0,"ocorrencias"]],
    types: placeholder as Registry['ocorrencias.store']['types'],
  },
  'ocorrencias.show': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/ocorrencias/:id',
    tokens: [[0,"api"],[0,"v1"],[0,"ocorrencias"],[1,"id"]],
    types: placeholder as Registry['ocorrencias.show']['types'],
  },
  'ocorrencias.update': {
    methods: ["PUT"],
    pattern: '/api/v1/ocorrencias/:id',
    tokens: [[0,"api"],[0,"v1"],[0,"ocorrencias"],[1,"id"]],
    types: placeholder as Registry['ocorrencias.update']['types'],
  },
  'ocorrencias.destroy': {
    methods: ["DELETE"],
    pattern: '/api/v1/ocorrencias/:id',
    tokens: [[0,"api"],[0,"v1"],[0,"ocorrencias"],[1,"id"]],
    types: placeholder as Registry['ocorrencias.destroy']['types'],
  },
  'testemunhos.index': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/testemunhos',
    tokens: [[0,"api"],[0,"v1"],[0,"testemunhos"]],
    types: placeholder as Registry['testemunhos.index']['types'],
  },
  'testemunhos.store': {
    methods: ["POST"],
    pattern: '/api/v1/testemunhos',
    tokens: [[0,"api"],[0,"v1"],[0,"testemunhos"]],
    types: placeholder as Registry['testemunhos.store']['types'],
  },
  'testemunhos.show': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/testemunhos/:id',
    tokens: [[0,"api"],[0,"v1"],[0,"testemunhos"],[1,"id"]],
    types: placeholder as Registry['testemunhos.show']['types'],
  },
  'testemunhos.update': {
    methods: ["PUT"],
    pattern: '/api/v1/testemunhos/:id',
    tokens: [[0,"api"],[0,"v1"],[0,"testemunhos"],[1,"id"]],
    types: placeholder as Registry['testemunhos.update']['types'],
  },
  'testemunhos.destroy': {
    methods: ["DELETE"],
    pattern: '/api/v1/testemunhos/:id',
    tokens: [[0,"api"],[0,"v1"],[0,"testemunhos"],[1,"id"]],
    types: placeholder as Registry['testemunhos.destroy']['types'],
  },
  'participacoes.index': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/participacoes',
    tokens: [[0,"api"],[0,"v1"],[0,"participacoes"]],
    types: placeholder as Registry['participacoes.index']['types'],
  },
  'participacoes.store': {
    methods: ["POST"],
    pattern: '/api/v1/participacoes',
    tokens: [[0,"api"],[0,"v1"],[0,"participacoes"]],
    types: placeholder as Registry['participacoes.store']['types'],
  },
  'participacoes.show': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/participacoes/:id_ocorrencia/:id_pessoa',
    tokens: [[0,"api"],[0,"v1"],[0,"participacoes"],[1,"id_ocorrencia"],[1,"id_pessoa"]],
    types: placeholder as Registry['participacoes.show']['types'],
  },
  'participacoes.destroy': {
    methods: ["DELETE"],
    pattern: '/api/v1/participacoes/:id_ocorrencia/:id_pessoa',
    tokens: [[0,"api"],[0,"v1"],[0,"participacoes"],[1,"id_ocorrencia"],[1,"id_pessoa"]],
    types: placeholder as Registry['participacoes.destroy']['types'],
  },
  'users.update_role': {
    methods: ["PATCH"],
    pattern: '/api/v1/admin/users/:id_usuario/role',
    tokens: [[0,"api"],[0,"v1"],[0,"admin"],[0,"users"],[1,"id_usuario"],[0,"role"]],
    types: placeholder as Registry['users.update_role']['types'],
  },
  'coordenadores.index': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/coordenadores',
    tokens: [[0,"api"],[0,"v1"],[0,"coordenadores"]],
    types: placeholder as Registry['coordenadores.index']['types'],
  },
  'coordenadores.store': {
    methods: ["POST"],
    pattern: '/api/v1/coordenadores',
    tokens: [[0,"api"],[0,"v1"],[0,"coordenadores"]],
    types: placeholder as Registry['coordenadores.store']['types'],
  },
  'coordenadores.show': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/coordenadores/:id_usuario',
    tokens: [[0,"api"],[0,"v1"],[0,"coordenadores"],[1,"id_usuario"]],
    types: placeholder as Registry['coordenadores.show']['types'],
  },
  'coordenadores.update': {
    methods: ["PUT"],
    pattern: '/api/v1/coordenadores/:id_usuario',
    tokens: [[0,"api"],[0,"v1"],[0,"coordenadores"],[1,"id_usuario"]],
    types: placeholder as Registry['coordenadores.update']['types'],
  },
  'coordenadores.destroy': {
    methods: ["DELETE"],
    pattern: '/api/v1/coordenadores/:id_usuario',
    tokens: [[0,"api"],[0,"v1"],[0,"coordenadores"],[1,"id_usuario"]],
    types: placeholder as Registry['coordenadores.destroy']['types'],
  },
} as const satisfies Record<string, AdonisEndpoint>

export { routes }

export const registry = {
  routes,
  $tree: {} as ApiDefinition,
}

declare module '@tuyau/core/types' {
  export interface UserRegistry {
    routes: typeof routes
    $tree: ApiDefinition
  }
}
