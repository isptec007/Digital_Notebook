/* eslint-disable prettier/prettier */
/// <reference path="../manifest.d.ts" />

import type { ExtractBody, ExtractErrorResponse, ExtractQuery, ExtractQueryForGet, ExtractRawResponse, ExtractResponse, Method, PathWithRegistry, PatternsByMethod, RouteWithRegistry } from '@tuyau/core/types'
import type { InferInput, SimpleError } from '@vinejs/vine/types'
import type { routes } from './index.ts'

export type ParamValue = string | number | bigint | boolean

export interface Registry {
  'docs.openapi': {
    methods: ["GET","HEAD"]
    pattern: '/openapi.json'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: unknown
      errorResponse: unknown
      rawResponse: ExtractRawResponse<unknown>
    }
  }
  'docs.openapi_yaml': {
    methods: ["GET","HEAD"]
    pattern: '/openapi.yaml'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: unknown
      errorResponse: unknown
      rawResponse: ExtractRawResponse<unknown>
    }
  }
  'docs.ui': {
    methods: ["GET","HEAD"]
    pattern: '/docs'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: unknown
      errorResponse: unknown
      rawResponse: ExtractRawResponse<unknown>
    }
  }
  'auth.login': {
    methods: ["POST"]
    pattern: '/api/v1/auth/login'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/mvp').loginValidator)>>
      paramsTuple: []
      params: {}
      query: ExtractQuery<InferInput<(typeof import('#validators/mvp').loginValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/auth_controller').default['login']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/auth_controller').default['login']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/auth_controller').default['login']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'auth.signup': {
    methods: ["POST"]
    pattern: '/api/v1/auth/signup'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/mvp').signupValidator)>>
      paramsTuple: []
      params: {}
      query: ExtractQuery<InferInput<(typeof import('#validators/mvp').signupValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/auth_controller').default['signup']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/auth_controller').default['signup']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/auth_controller').default['signup']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'auth.logout': {
    methods: ["POST"]
    pattern: '/api/v1/auth/logout'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/auth_controller').default['logout']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/auth_controller').default['logout']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/auth_controller').default['logout']>>>
    }
  }
  'auth.me': {
    methods: ["GET","HEAD"]
    pattern: '/api/v1/auth/me'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/auth_controller').default['me']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/auth_controller').default['me']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/auth_controller').default['me']>>>
    }
  }
  'visao_geral.show': {
    methods: ["GET","HEAD"]
    pattern: '/api/v1/visao-geral'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/visao_geral_controller').default['show']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/visao_geral_controller').default['show']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/visao_geral_controller').default['show']>>>
    }
  }
  'turmas.index': {
    methods: ["GET","HEAD"]
    pattern: '/api/v1/turmas'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/turmas_controller').default['index']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/turmas_controller').default['index']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/turmas_controller').default['index']>>>
    }
  }
  'turmas.store': {
    methods: ["POST"]
    pattern: '/api/v1/turmas'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/mvp').turmaValidator)>>
      paramsTuple: []
      params: {}
      query: ExtractQuery<InferInput<(typeof import('#validators/mvp').turmaValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/turmas_controller').default['store']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/turmas_controller').default['store']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/turmas_controller').default['store']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'turmas.show': {
    methods: ["GET","HEAD"]
    pattern: '/api/v1/turmas/:id'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/turmas_controller').default['show']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/turmas_controller').default['show']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/turmas_controller').default['show']>>>
    }
  }
  'turmas.update': {
    methods: ["PUT","PATCH"]
    pattern: '/api/v1/turmas/:id'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/mvp').turmaValidator)>>
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#validators/mvp').turmaValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/turmas_controller').default['update']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/turmas_controller').default['update']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/turmas_controller').default['update']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'alunos.historico': {
    methods: ["GET","HEAD"]
    pattern: '/api/v1/alunos/:id/historico'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/alunos_controller').default['historico']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/alunos_controller').default['historico']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/alunos_controller').default['historico']>>>
    }
  }
  'alunos.index': {
    methods: ["GET","HEAD"]
    pattern: '/api/v1/alunos'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: ExtractQueryForGet<InferInput<(typeof import('#validators/mvp').alunoFiltrosValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/alunos_controller').default['index']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/alunos_controller').default['index']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/alunos_controller').default['index']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'alunos.store': {
    methods: ["POST"]
    pattern: '/api/v1/alunos'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/mvp').alunoValidator)>>
      paramsTuple: []
      params: {}
      query: ExtractQuery<InferInput<(typeof import('#validators/mvp').alunoValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/alunos_controller').default['store']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/alunos_controller').default['store']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/alunos_controller').default['store']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'alunos.show': {
    methods: ["GET","HEAD"]
    pattern: '/api/v1/alunos/:id'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/alunos_controller').default['show']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/alunos_controller').default['show']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/alunos_controller').default['show']>>>
    }
  }
  'alunos.update': {
    methods: ["PUT","PATCH"]
    pattern: '/api/v1/alunos/:id'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/mvp').alunoValidator)>>
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#validators/mvp').alunoValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/alunos_controller').default['update']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/alunos_controller').default['update']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/alunos_controller').default['update']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'ocorrencias.index': {
    methods: ["GET","HEAD"]
    pattern: '/api/v1/ocorrencias'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: ExtractQueryForGet<InferInput<(typeof import('#validators/mvp').ocorrenciaFiltrosValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/ocorrencias_controller').default['index']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/ocorrencias_controller').default['index']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/ocorrencias_controller').default['index']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'ocorrencias.store': {
    methods: ["POST"]
    pattern: '/api/v1/ocorrencias'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/mvp').ocorrenciaValidator)>>
      paramsTuple: []
      params: {}
      query: ExtractQuery<InferInput<(typeof import('#validators/mvp').ocorrenciaValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/ocorrencias_controller').default['store']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/ocorrencias_controller').default['store']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/ocorrencias_controller').default['store']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'ocorrencias.show': {
    methods: ["GET","HEAD"]
    pattern: '/api/v1/ocorrencias/:id'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/ocorrencias_controller').default['show']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/ocorrencias_controller').default['show']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/ocorrencias_controller').default['show']>>>
    }
  }
  'ocorrencias.update': {
    methods: ["PUT","PATCH"]
    pattern: '/api/v1/ocorrencias/:id'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/mvp').ocorrenciaValidator)>>
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#validators/mvp').ocorrenciaValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/ocorrencias_controller').default['update']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/ocorrencias_controller').default['update']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/ocorrencias_controller').default['update']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'medidas.index': {
    methods: ["GET","HEAD"]
    pattern: '/api/v1/ocorrencias/:id/medidas'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/medidas_controller').default['index']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/medidas_controller').default['index']>>>
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/medidas_controller').default['index']>>>
    }
  }
  'medidas.store': {
    methods: ["POST"]
    pattern: '/api/v1/ocorrencias/:id/medidas'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/mvp').medidaValidator)>>
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#validators/mvp').medidaValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/medidas_controller').default['store']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/medidas_controller').default['store']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/medidas_controller').default['store']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'medidas.update': {
    methods: ["PUT"]
    pattern: '/api/v1/ocorrencias/:id/medidas/:medida_id'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/mvp').edicaoMedidaValidator)>>
      paramsTuple: [ParamValue, ParamValue]
      params: { id: ParamValue; medida_id: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#validators/mvp').edicaoMedidaValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/medidas_controller').default['update']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/medidas_controller').default['update']>>> | { status: 422; response: { errors: SimpleError[] } }
      rawResponse: ExtractRawResponse<Awaited<ReturnType<import('#controllers/medidas_controller').default['update']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
}

export namespace Route {
  export type Request<Name extends keyof typeof routes> = RouteWithRegistry.Request<typeof routes, Name>
  export type Response<Name extends keyof typeof routes> = RouteWithRegistry.Response<typeof routes, Name>
  export type Params<Name extends keyof typeof routes> = RouteWithRegistry.Params<typeof routes, Name>
  export type Body<Name extends keyof typeof routes> = RouteWithRegistry.Body<typeof routes, Name>
  export type Query<Name extends keyof typeof routes> = RouteWithRegistry.Query<typeof routes, Name>
  export type Error<Name extends keyof typeof routes> = RouteWithRegistry.Error<typeof routes, Name>
}

export namespace Path {
  export type Request<M extends Method, P extends PatternsByMethod<typeof routes, M>> =
    PathWithRegistry.Request<typeof routes, M, P>
  export type Response<M extends Method, P extends PatternsByMethod<typeof routes, M>> =
    PathWithRegistry.Response<typeof routes, M, P>
  export type Params<M extends Method, P extends PatternsByMethod<typeof routes, M>> =
    PathWithRegistry.Params<typeof routes, M, P>
  export type Body<M extends Method, P extends PatternsByMethod<typeof routes, M>> =
    PathWithRegistry.Body<typeof routes, M, P>
  export type Query<M extends Method, P extends PatternsByMethod<typeof routes, M>> =
    PathWithRegistry.Query<typeof routes, M, P>
  export type Error<M extends Method, P extends PatternsByMethod<typeof routes, M>> =
    PathWithRegistry.Error<typeof routes, M, P>
}
