import db from '@adonisjs/lucid/services/db'
import Aluno from '#models/aluno'
import Medida from '#models/medida'
import Ocorrencia from '#models/ocorrencia'
import Turma from '#models/turma'

export default class VisaoGeralController {
  /** Reúne os totais da Caderneta e as quatro ocorrências mais recentes. */
  async show() {
    const totais = await db
      .query()
      .select(
        db.from(Turma.table).count('*').as('turmas'),
        db.from(Aluno.table).count('*').as('alunos'),
        db.from(Ocorrencia.table).count('*').as('ocorrencias'),
        db.from(Medida.table).count('*').as('medidas'),
        db.from(Turma.table).max('ano_lectivo').as('ano_lectivo')
      )
      .firstOrFail()
    const recentes = await Ocorrencia.queryComContagens()
      .orderBy('ocorrida_em', 'desc')
      .orderBy('id', 'desc')
      .limit(4)
    return {
      totais: {
        turmas: Number(totais.turmas),
        alunos: Number(totais.alunos),
        ocorrencias: Number(totais.ocorrencias),
        medidas: Number(totais.medidas),
      },
      ano_lectivo: totais.ano_lectivo,
      ocorrencias_recentes: recentes,
    }
  }
}
