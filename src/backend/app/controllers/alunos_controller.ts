import type { HttpContext } from '@adonisjs/core/http'
import Aluno from '#models/aluno'
import { alunoFiltrosValidator, alunoValidator } from '#validators/mvp'

export default class AlunosController {
  /** Pesquisa alunos por nome, processo e turma actual. */
  async index({ request }: HttpContext) {
    const {
      pesquisa,
      numero_processo: numeroProcesso,
      turma_id: turmaId,
      pagina = 1,
      por_pagina: porPagina = 20,
    } = await alunoFiltrosValidator.validate(request.qs())
    const query = Aluno.query().preload('turma').orderBy('nome').orderBy('id')
    if (pesquisa) {
      query.where((search) =>
        search.whereILike('nome', `%${pesquisa}%`).orWhereILike('numero_processo', `%${pesquisa}%`)
      )
    }
    if (numeroProcesso !== undefined) query.where('numero_processo', numeroProcesso)
    if (turmaId !== undefined) query.where('turma_id', turmaId)
    return query.paginate(pagina, porPagina)
  }

  /** Regista um aluno na turma indicada. */
  async store({ request, response }: HttpContext) {
    const {
      nome,
      numero_processo: numeroProcesso,
      turma_id: turmaId,
    } = await request.validateUsing(alunoValidator)
    const aluno = await Aluno.create({ nome, numeroProcesso, turmaId })
    return response.created(aluno)
  }

  /** Mostra a ficha do aluno e a sua turma actual. */
  async show({ params }: HttpContext) {
    return Aluno.query().where('id', params.id).preload('turma').firstOrFail()
  }

  /** Actualiza a ficha e permite transferir o aluno para outra turma. */
  async update({ params, request }: HttpContext) {
    const {
      nome,
      numero_processo: numeroProcesso,
      turma_id: turmaId,
    } = await request.validateUsing(alunoValidator)
    const aluno = await Aluno.findOrFail(params.id)
    return aluno.merge({ nome, numeroProcesso, turmaId }).save()
  }

  /** Reúne as ocorrências e medidas do aluno, da mais recente para a mais antiga. */
  async historico({ params }: HttpContext) {
    const aluno = await Aluno.findOrFail(params.id)
    await aluno.load('turma')
    const envolvimentos = await aluno
      .related('envolvimentos')
      .query()
      .join('ocorrencias', 'ocorrencias.id', 'ocorrencia_aluno.ocorrencia_id')
      .select('ocorrencia_aluno.*')
      .orderBy('ocorrencias.ocorrida_em', 'desc')
      .orderBy('ocorrencias.id', 'desc')
      .preload('ocorrencia')
      .preload('turmaNaOcorrencia')
      .preload('medidas', (medidas) =>
        medidas.orderBy('data_decisao', 'desc').orderBy('id', 'desc')
      )
    return { aluno, envolvimentos }
  }
}
