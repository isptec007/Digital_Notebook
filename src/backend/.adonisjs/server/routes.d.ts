import '@adonisjs/core/types/http'

type ParamValue = string | number | bigint | boolean

export type ScannedRoutes = {
  ALL: {
    'auth.login': { paramsTuple?: []; params?: {} }
    'auth.logout': { paramsTuple?: []; params?: {} }
    'auth.me': { paramsTuple?: []; params?: {} }
    'users.store': { paramsTuple?: []; params?: {} }
    'users.me': { paramsTuple?: []; params?: {} }
    'users.update_me': { paramsTuple?: []; params?: {} }
    'users.index': { paramsTuple?: []; params?: {} }
    'users.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'users.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'users.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'pessoas.index': { paramsTuple?: []; params?: {} }
    'pessoas.store': { paramsTuple?: []; params?: {} }
    'pessoas.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'pessoas.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'pessoas.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'alunos.index': { paramsTuple?: []; params?: {} }
    'alunos.store': { paramsTuple?: []; params?: {} }
    'alunos.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'alunos.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'alunos.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'turmas.index': { paramsTuple?: []; params?: {} }
    'turmas.store': { paramsTuple?: []; params?: {} }
    'turmas.index_turnos': { paramsTuple: [ParamValue]; params: {'id_turma': ParamValue} }
    'turmas.store_turno': { paramsTuple: [ParamValue]; params: {'id_turma': ParamValue} }
    'turmas.destroy_turno': { paramsTuple: [ParamValue,ParamValue]; params: {'id_turma': ParamValue,'id_turno': ParamValue} }
    'turmas.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'turmas.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'turmas.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'funcionarios.index': { paramsTuple?: []; params?: {} }
    'funcionarios.store': { paramsTuple?: []; params?: {} }
    'funcionarios.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'funcionarios.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'funcionarios.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'encarregados.index': { paramsTuple?: []; params?: {} }
    'encarregados.store': { paramsTuple?: []; params?: {} }
    'encarregados.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'encarregados.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'encarregados.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'cursos.index': { paramsTuple?: []; params?: {} }
    'cursos.store': { paramsTuple?: []; params?: {} }
    'cursos.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'cursos.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'cursos.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'turnos.index': { paramsTuple?: []; params?: {} }
    'turnos.store': { paramsTuple?: []; params?: {} }
    'turnos.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'turnos.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'turnos.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'matriculas.index': { paramsTuple?: []; params?: {} }
    'matriculas.store': { paramsTuple?: []; params?: {} }
    'matriculas.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'matriculas.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'matriculas.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'ocorrencias.index': { paramsTuple?: []; params?: {} }
    'ocorrencias.store': { paramsTuple?: []; params?: {} }
    'ocorrencias.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'ocorrencias.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'ocorrencias.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'testemunhos.index': { paramsTuple?: []; params?: {} }
    'testemunhos.store': { paramsTuple?: []; params?: {} }
    'testemunhos.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'testemunhos.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'testemunhos.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'participacoes.index': { paramsTuple?: []; params?: {} }
    'participacoes.store': { paramsTuple?: []; params?: {} }
    'participacoes.show': { paramsTuple: [ParamValue,ParamValue]; params: {'id_ocorrencia': ParamValue,'id_pessoa': ParamValue} }
    'participacoes.destroy': { paramsTuple: [ParamValue,ParamValue]; params: {'id_ocorrencia': ParamValue,'id_pessoa': ParamValue} }
    'users.update_role': { paramsTuple: [ParamValue]; params: {'id_usuario': ParamValue} }
    'coordenadores.index': { paramsTuple?: []; params?: {} }
    'coordenadores.store': { paramsTuple?: []; params?: {} }
    'coordenadores.show': { paramsTuple: [ParamValue]; params: {'id_usuario': ParamValue} }
    'coordenadores.update': { paramsTuple: [ParamValue]; params: {'id_usuario': ParamValue} }
    'coordenadores.destroy': { paramsTuple: [ParamValue]; params: {'id_usuario': ParamValue} }
  }
  POST: {
    'auth.login': { paramsTuple?: []; params?: {} }
    'auth.logout': { paramsTuple?: []; params?: {} }
    'users.store': { paramsTuple?: []; params?: {} }
    'pessoas.store': { paramsTuple?: []; params?: {} }
    'alunos.store': { paramsTuple?: []; params?: {} }
    'turmas.store': { paramsTuple?: []; params?: {} }
    'turmas.store_turno': { paramsTuple: [ParamValue]; params: {'id_turma': ParamValue} }
    'funcionarios.store': { paramsTuple?: []; params?: {} }
    'encarregados.store': { paramsTuple?: []; params?: {} }
    'cursos.store': { paramsTuple?: []; params?: {} }
    'turnos.store': { paramsTuple?: []; params?: {} }
    'matriculas.store': { paramsTuple?: []; params?: {} }
    'ocorrencias.store': { paramsTuple?: []; params?: {} }
    'testemunhos.store': { paramsTuple?: []; params?: {} }
    'participacoes.store': { paramsTuple?: []; params?: {} }
    'coordenadores.store': { paramsTuple?: []; params?: {} }
  }
  GET: {
    'auth.me': { paramsTuple?: []; params?: {} }
    'users.me': { paramsTuple?: []; params?: {} }
    'users.index': { paramsTuple?: []; params?: {} }
    'users.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'pessoas.index': { paramsTuple?: []; params?: {} }
    'pessoas.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'alunos.index': { paramsTuple?: []; params?: {} }
    'alunos.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'turmas.index': { paramsTuple?: []; params?: {} }
    'turmas.index_turnos': { paramsTuple: [ParamValue]; params: {'id_turma': ParamValue} }
    'turmas.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'funcionarios.index': { paramsTuple?: []; params?: {} }
    'funcionarios.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'encarregados.index': { paramsTuple?: []; params?: {} }
    'encarregados.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'cursos.index': { paramsTuple?: []; params?: {} }
    'cursos.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'turnos.index': { paramsTuple?: []; params?: {} }
    'turnos.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'matriculas.index': { paramsTuple?: []; params?: {} }
    'matriculas.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'ocorrencias.index': { paramsTuple?: []; params?: {} }
    'ocorrencias.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'testemunhos.index': { paramsTuple?: []; params?: {} }
    'testemunhos.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'participacoes.index': { paramsTuple?: []; params?: {} }
    'participacoes.show': { paramsTuple: [ParamValue,ParamValue]; params: {'id_ocorrencia': ParamValue,'id_pessoa': ParamValue} }
    'coordenadores.index': { paramsTuple?: []; params?: {} }
    'coordenadores.show': { paramsTuple: [ParamValue]; params: {'id_usuario': ParamValue} }
  }
  HEAD: {
    'auth.me': { paramsTuple?: []; params?: {} }
    'users.me': { paramsTuple?: []; params?: {} }
    'users.index': { paramsTuple?: []; params?: {} }
    'users.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'pessoas.index': { paramsTuple?: []; params?: {} }
    'pessoas.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'alunos.index': { paramsTuple?: []; params?: {} }
    'alunos.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'turmas.index': { paramsTuple?: []; params?: {} }
    'turmas.index_turnos': { paramsTuple: [ParamValue]; params: {'id_turma': ParamValue} }
    'turmas.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'funcionarios.index': { paramsTuple?: []; params?: {} }
    'funcionarios.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'encarregados.index': { paramsTuple?: []; params?: {} }
    'encarregados.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'cursos.index': { paramsTuple?: []; params?: {} }
    'cursos.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'turnos.index': { paramsTuple?: []; params?: {} }
    'turnos.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'matriculas.index': { paramsTuple?: []; params?: {} }
    'matriculas.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'ocorrencias.index': { paramsTuple?: []; params?: {} }
    'ocorrencias.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'testemunhos.index': { paramsTuple?: []; params?: {} }
    'testemunhos.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'participacoes.index': { paramsTuple?: []; params?: {} }
    'participacoes.show': { paramsTuple: [ParamValue,ParamValue]; params: {'id_ocorrencia': ParamValue,'id_pessoa': ParamValue} }
    'coordenadores.index': { paramsTuple?: []; params?: {} }
    'coordenadores.show': { paramsTuple: [ParamValue]; params: {'id_usuario': ParamValue} }
  }
  PATCH: {
    'users.update_me': { paramsTuple?: []; params?: {} }
    'users.update_role': { paramsTuple: [ParamValue]; params: {'id_usuario': ParamValue} }
  }
  PUT: {
    'users.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'pessoas.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'alunos.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'turmas.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'funcionarios.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'encarregados.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'cursos.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'turnos.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'matriculas.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'ocorrencias.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'testemunhos.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'coordenadores.update': { paramsTuple: [ParamValue]; params: {'id_usuario': ParamValue} }
  }
  DELETE: {
    'users.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'pessoas.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'alunos.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'turmas.destroy_turno': { paramsTuple: [ParamValue,ParamValue]; params: {'id_turma': ParamValue,'id_turno': ParamValue} }
    'turmas.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'funcionarios.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'encarregados.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'cursos.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'turnos.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'matriculas.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'ocorrencias.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'testemunhos.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'participacoes.destroy': { paramsTuple: [ParamValue,ParamValue]; params: {'id_ocorrencia': ParamValue,'id_pessoa': ParamValue} }
    'coordenadores.destroy': { paramsTuple: [ParamValue]; params: {'id_usuario': ParamValue} }
  }
}
declare module '@adonisjs/core/types/http' {
  export interface RoutesList extends ScannedRoutes {}
}