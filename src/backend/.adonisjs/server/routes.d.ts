import '@adonisjs/core/types/http'

type ParamValue = string | number | bigint | boolean

export type ScannedRoutes = {
  ALL: {
    'docs.openapi': { paramsTuple?: []; params?: {} }
    'docs.openapi_yaml': { paramsTuple?: []; params?: {} }
    'docs.ui': { paramsTuple?: []; params?: {} }
    'auth.login': { paramsTuple?: []; params?: {} }
    'auth.signup': { paramsTuple?: []; params?: {} }
    'auth.logout': { paramsTuple?: []; params?: {} }
    'auth.me': { paramsTuple?: []; params?: {} }
    'visao_geral.show': { paramsTuple?: []; params?: {} }
    'turmas.index': { paramsTuple?: []; params?: {} }
    'turmas.store': { paramsTuple?: []; params?: {} }
    'turmas.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'turmas.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'alunos.historico': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'alunos.index': { paramsTuple?: []; params?: {} }
    'alunos.store': { paramsTuple?: []; params?: {} }
    'alunos.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'alunos.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'ocorrencias.index': { paramsTuple?: []; params?: {} }
    'ocorrencias.store': { paramsTuple?: []; params?: {} }
    'ocorrencias.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'ocorrencias.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'medidas.index': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'medidas.store': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'medidas.update': { paramsTuple: [ParamValue,ParamValue]; params: {'id': ParamValue,'medida_id': ParamValue} }
  }
  GET: {
    'docs.openapi': { paramsTuple?: []; params?: {} }
    'docs.openapi_yaml': { paramsTuple?: []; params?: {} }
    'docs.ui': { paramsTuple?: []; params?: {} }
    'auth.me': { paramsTuple?: []; params?: {} }
    'visao_geral.show': { paramsTuple?: []; params?: {} }
    'turmas.index': { paramsTuple?: []; params?: {} }
    'turmas.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'alunos.historico': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'alunos.index': { paramsTuple?: []; params?: {} }
    'alunos.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'ocorrencias.index': { paramsTuple?: []; params?: {} }
    'ocorrencias.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'medidas.index': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
  }
  HEAD: {
    'docs.openapi': { paramsTuple?: []; params?: {} }
    'docs.openapi_yaml': { paramsTuple?: []; params?: {} }
    'docs.ui': { paramsTuple?: []; params?: {} }
    'auth.me': { paramsTuple?: []; params?: {} }
    'visao_geral.show': { paramsTuple?: []; params?: {} }
    'turmas.index': { paramsTuple?: []; params?: {} }
    'turmas.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'alunos.historico': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'alunos.index': { paramsTuple?: []; params?: {} }
    'alunos.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'ocorrencias.index': { paramsTuple?: []; params?: {} }
    'ocorrencias.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'medidas.index': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
  }
  POST: {
    'auth.login': { paramsTuple?: []; params?: {} }
    'auth.signup': { paramsTuple?: []; params?: {} }
    'auth.logout': { paramsTuple?: []; params?: {} }
    'turmas.store': { paramsTuple?: []; params?: {} }
    'alunos.store': { paramsTuple?: []; params?: {} }
    'ocorrencias.store': { paramsTuple?: []; params?: {} }
    'medidas.store': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
  }
  PUT: {
    'turmas.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'alunos.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'ocorrencias.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'medidas.update': { paramsTuple: [ParamValue,ParamValue]; params: {'id': ParamValue,'medida_id': ParamValue} }
  }
  PATCH: {
    'turmas.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'alunos.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'ocorrencias.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
  }
}
declare module '@adonisjs/core/types/http' {
  export interface RoutesList extends ScannedRoutes {}
}