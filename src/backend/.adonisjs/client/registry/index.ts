/* eslint-disable prettier/prettier */
import type { AdonisEndpoint } from '@tuyau/core/types'
import type { Registry } from './schema.d.ts'
import type { ApiDefinition } from './tree.d.ts'

export type { Route, Path } from './schema.d.ts'

const placeholder: any = {}

const routes = {
  'docs.openapi': {
    methods: ["GET","HEAD"],
    pattern: '/openapi.json',
    tokens: [[0,"openapi.json"]],
    types: placeholder as Registry['docs.openapi']['types'],
  },
  'docs.openapi_yaml': {
    methods: ["GET","HEAD"],
    pattern: '/openapi.yaml',
    tokens: [[0,"openapi.yaml"]],
    types: placeholder as Registry['docs.openapi_yaml']['types'],
  },
  'docs.ui': {
    methods: ["GET","HEAD"],
    pattern: '/docs',
    tokens: [[0,"docs"]],
    types: placeholder as Registry['docs.ui']['types'],
  },
  'auth.login': {
    methods: ["POST"],
    pattern: '/api/v1/auth/login',
    tokens: [[0,"api"],[0,"v1"],[0,"auth"],[0,"login"]],
    types: placeholder as Registry['auth.login']['types'],
  },
  'auth.signup': {
    methods: ["POST"],
    pattern: '/api/v1/auth/signup',
    tokens: [[0,"api"],[0,"v1"],[0,"auth"],[0,"signup"]],
    types: placeholder as Registry['auth.signup']['types'],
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
  'visao_geral.show': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/visao-geral',
    tokens: [[0,"api"],[0,"v1"],[0,"visao-geral"]],
    types: placeholder as Registry['visao_geral.show']['types'],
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
  'turmas.show': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/turmas/:id',
    tokens: [[0,"api"],[0,"v1"],[0,"turmas"],[1,"id"]],
    types: placeholder as Registry['turmas.show']['types'],
  },
  'turmas.update': {
    methods: ["PUT","PATCH"],
    pattern: '/api/v1/turmas/:id',
    tokens: [[0,"api"],[0,"v1"],[0,"turmas"],[1,"id"]],
    types: placeholder as Registry['turmas.update']['types'],
  },
  'alunos.historico': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/alunos/:id/historico',
    tokens: [[0,"api"],[0,"v1"],[0,"alunos"],[1,"id"],[0,"historico"]],
    types: placeholder as Registry['alunos.historico']['types'],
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
    methods: ["PUT","PATCH"],
    pattern: '/api/v1/alunos/:id',
    tokens: [[0,"api"],[0,"v1"],[0,"alunos"],[1,"id"]],
    types: placeholder as Registry['alunos.update']['types'],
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
    methods: ["PUT","PATCH"],
    pattern: '/api/v1/ocorrencias/:id',
    tokens: [[0,"api"],[0,"v1"],[0,"ocorrencias"],[1,"id"]],
    types: placeholder as Registry['ocorrencias.update']['types'],
  },
  'medidas.index': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/ocorrencias/:id/medidas',
    tokens: [[0,"api"],[0,"v1"],[0,"ocorrencias"],[1,"id"],[0,"medidas"]],
    types: placeholder as Registry['medidas.index']['types'],
  },
  'medidas.store': {
    methods: ["POST"],
    pattern: '/api/v1/ocorrencias/:id/medidas',
    tokens: [[0,"api"],[0,"v1"],[0,"ocorrencias"],[1,"id"],[0,"medidas"]],
    types: placeholder as Registry['medidas.store']['types'],
  },
  'medidas.update': {
    methods: ["PUT"],
    pattern: '/api/v1/ocorrencias/:id/medidas/:medida_id',
    tokens: [[0,"api"],[0,"v1"],[0,"ocorrencias"],[1,"id"],[0,"medidas"],[1,"medida_id"]],
    types: placeholder as Registry['medidas.update']['types'],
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
