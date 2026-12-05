/* eslint-disable prettier/prettier */
import type { routes } from './index.ts'

export interface ApiDefinition {
  auth: {
    login: typeof routes['auth.login']
    logout: typeof routes['auth.logout']
    me: typeof routes['auth.me']
  }
  users: {
    store: typeof routes['users.store']
    index: typeof routes['users.index']
    me: typeof routes['users.me']
    updateMe: typeof routes['users.update_me']
    show: typeof routes['users.show']
    update: typeof routes['users.update']
    destroy: typeof routes['users.destroy']
    updateRole: typeof routes['users.update_role']
  }
  pessoas: {
    index: typeof routes['pessoas.index']
    store: typeof routes['pessoas.store']
    show: typeof routes['pessoas.show']
    update: typeof routes['pessoas.update']
    destroy: typeof routes['pessoas.destroy']
  }
  alunos: {
    index: typeof routes['alunos.index']
    store: typeof routes['alunos.store']
    show: typeof routes['alunos.show']
    update: typeof routes['alunos.update']
    destroy: typeof routes['alunos.destroy']
  }
  turmas: {
    index: typeof routes['turmas.index']
    store: typeof routes['turmas.store']
    indexTurnos: typeof routes['turmas.index_turnos']
    storeTurno: typeof routes['turmas.store_turno']
    destroyTurno: typeof routes['turmas.destroy_turno']
    show: typeof routes['turmas.show']
    update: typeof routes['turmas.update']
    destroy: typeof routes['turmas.destroy']
  }
  funcionarios: {
    index: typeof routes['funcionarios.index']
    store: typeof routes['funcionarios.store']
    show: typeof routes['funcionarios.show']
    update: typeof routes['funcionarios.update']
    destroy: typeof routes['funcionarios.destroy']
  }
  encarregados: {
    index: typeof routes['encarregados.index']
    store: typeof routes['encarregados.store']
    show: typeof routes['encarregados.show']
    update: typeof routes['encarregados.update']
    destroy: typeof routes['encarregados.destroy']
  }
  cursos: {
    index: typeof routes['cursos.index']
    store: typeof routes['cursos.store']
    show: typeof routes['cursos.show']
    update: typeof routes['cursos.update']
    destroy: typeof routes['cursos.destroy']
  }
  turnos: {
    index: typeof routes['turnos.index']
    store: typeof routes['turnos.store']
    show: typeof routes['turnos.show']
    update: typeof routes['turnos.update']
    destroy: typeof routes['turnos.destroy']
  }
  matriculas: {
    index: typeof routes['matriculas.index']
    store: typeof routes['matriculas.store']
    show: typeof routes['matriculas.show']
    update: typeof routes['matriculas.update']
    destroy: typeof routes['matriculas.destroy']
  }
  ocorrencias: {
    index: typeof routes['ocorrencias.index']
    store: typeof routes['ocorrencias.store']
    show: typeof routes['ocorrencias.show']
    update: typeof routes['ocorrencias.update']
    destroy: typeof routes['ocorrencias.destroy']
  }
  testemunhos: {
    index: typeof routes['testemunhos.index']
    store: typeof routes['testemunhos.store']
    show: typeof routes['testemunhos.show']
    update: typeof routes['testemunhos.update']
    destroy: typeof routes['testemunhos.destroy']
  }
  participacoes: {
    index: typeof routes['participacoes.index']
    store: typeof routes['participacoes.store']
    show: typeof routes['participacoes.show']
    destroy: typeof routes['participacoes.destroy']
  }
  coordenadores: {
    index: typeof routes['coordenadores.index']
    store: typeof routes['coordenadores.store']
    show: typeof routes['coordenadores.show']
    update: typeof routes['coordenadores.update']
    destroy: typeof routes['coordenadores.destroy']
  }
}
