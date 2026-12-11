import { Exception } from '@adonisjs/core/exceptions'
import type { HttpContext } from '@adonisjs/core/http'
import Medida from '#models/medida'
import Ocorrencia from '#models/ocorrencia'
import OcorrenciaAluno from '#models/ocorrencia_aluno'
import { edicaoMedidaValidator, medidaValidator } from '#validators/mvp'

export default class MedidasController {
  /** Lista as medidas da ocorrência com a identificação do aluno. */
  async index({ params }: HttpContext) {
    await Ocorrencia.findOrFail(params.id)
    return Medida.query()
      .whereHas('envolvimento', (envolvimento) => envolvimento.where('ocorrencia_id', params.id))
      .preload('envolvimento', (envolvimento) => envolvimento.preload('aluno'))
      .orderBy('data_decisao', 'desc')
      .orderBy('id', 'desc')
  }

  /** Aplica uma medida a um aluno inscrito como envolvido na ocorrência. */
  async store({ params, request, response }: HttpContext) {
    const {
      aluno_id: alunoId,
      descricao,
      data_decisao: dataDecisao,
    } = await request.validateUsing(medidaValidator)
    await Ocorrencia.findOrFail(params.id)
    const envolvimento = await OcorrenciaAluno.query()
      .where('ocorrencia_id', params.id)
      .where('aluno_id', alunoId)
      .first()
    if (!envolvimento)
      throw new Exception('O aluno não está envolvido nesta ocorrência.', { status: 422 })

    const medida = await Medida.create({
      ocorrenciaAlunoId: envolvimento.id,
      descricao,
      dataDecisao,
    })
    return response.created(medida)
  }

  /** Corrige a descrição e a data da decisão, preservando o envolvimento associado. */
  async update({ params, request }: HttpContext) {
    const { descricao, data_decisao: dataDecisao } =
      await request.validateUsing(edicaoMedidaValidator)
    const medida = await Medida.query()
      .where('id', params.medida_id)
      .whereHas('envolvimento', (envolvimento) => envolvimento.where('ocorrencia_id', params.id))
      .firstOrFail()
    return medida.merge({ descricao, dataDecisao }).save()
  }
}
