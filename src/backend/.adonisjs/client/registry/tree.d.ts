/* eslint-disable prettier/prettier */
import type { routes } from './index.ts'

export interface ApiDefinition {
  docs: {
    openapi: typeof routes['docs.openapi']
    openapiYaml: typeof routes['docs.openapi_yaml']
    ui: typeof routes['docs.ui']
  }
  auth: {
    login: typeof routes['auth.login']
    signup: typeof routes['auth.signup']
    logout: typeof routes['auth.logout']
    me: typeof routes['auth.me']
  }
  visaoGeral: {
    show: typeof routes['visao_geral.show']
  }
  turmas: {
    index: typeof routes['turmas.index']
    store: typeof routes['turmas.store']
    show: typeof routes['turmas.show']
    update: typeof routes['turmas.update']
  }
  alunos: {
    historico: typeof routes['alunos.historico']
    index: typeof routes['alunos.index']
    store: typeof routes['alunos.store']
    show: typeof routes['alunos.show']
    update: typeof routes['alunos.update']
  }
  ocorrencias: {
    index: typeof routes['ocorrencias.index']
    store: typeof routes['ocorrencias.store']
    show: typeof routes['ocorrencias.show']
    update: typeof routes['ocorrencias.update']
  }
  medidas: {
    index: typeof routes['medidas.index']
    store: typeof routes['medidas.store']
    update: typeof routes['medidas.update']
  }
}
