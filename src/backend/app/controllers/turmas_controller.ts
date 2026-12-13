import type { HttpContext } from '@adonisjs/core/http'
import Turma from '#models/turma'
import { turmaValidator } from '#validators/mvp'

export default class TurmasController {
  /** Lista as turmas por código. */
  async index() {
    const turmas = await Turma.query().withCount('alunos').orderBy('codigo')
    return turmas.map((turma) => ({
      ...turma.serialize(),
      total_alunos: Number(turma.$extras.alunos_count),
    }))
  }

  /** Regista uma turma com o seu código institucional. */
  async store({ request, response }: HttpContext) {
    const { codigo, nome, ano_lectivo: anoLectivo } = await request.validateUsing(turmaValidator)
    const turma = await Turma.create({ codigo, nome, anoLectivo })
    return response.created(turma)
  }

  /** Mostra a turma com os alunos actualmente associados. */
  async show({ params }: HttpContext) {
    return Turma.query()
      .where('id', params.id)
      .preload('alunos', (alunos) => alunos.orderBy('nome').orderBy('id'))
      .firstOrFail()
  }

  /** Actualiza os dados da turma. */
  async update({ params, request }: HttpContext) {
    const { codigo, nome, ano_lectivo: anoLectivo } = await request.validateUsing(turmaValidator)
    const turma = await Turma.findOrFail(params.id)
    return turma.merge({ codigo, nome, anoLectivo }).save()
  }
}
