import { Exception } from '@adonisjs/core/exceptions'
import type { HttpContext } from '@adonisjs/core/http'
import db from '@adonisjs/lucid/services/db'
import { DateTime } from 'luxon'
import Ocorrencia from '#models/ocorrencia'
import { sincronizarEnvolvidos } from '#services/ocorrencia_alunos'
import { ocorrenciaFiltrosValidator, ocorrenciaValidator } from '#validators/mvp'

/** Converte a data e hora do facto num instante válido com fuso definido. */
function dataDoFacto(value: string) {
  const data = DateTime.fromISO(value, { setZone: true })
  if (!data.isValid)
    throw new Exception('A data e hora da ocorrência são inválidas.', { status: 422 })
  return data.toUTC()
}

export default class OcorrenciasController {
  /** Lista ocorrências por título, data local e turma à data do facto. */
  async index({ request }: HttpContext) {
    const {
      pesquisa,
      data,
      turma_id: turmaId,
      pagina = 1,
      por_pagina: porPagina = 20,
    } = await ocorrenciaFiltrosValidator.validate(request.qs())
    const query = Ocorrencia.queryComContagens()
      .orderBy('ocorrida_em', 'desc')
      .orderBy('id', 'desc')
    if (pesquisa) query.whereILike('titulo', `%${pesquisa}%`)
    if (data) {
      const inicio = data.setZone('Africa/Luanda', { keepLocalTime: true }).startOf('day')
      query.where('ocorrida_em', '>=', inicio.toJSDate())
      query.where('ocorrida_em', '<', inicio.plus({ days: 1 }).toJSDate())
    }
    if (turmaId !== undefined) {
      query.whereHas('envolvidos', (envolvidos) =>
        envolvidos.where('turma_id_na_ocorrencia', turmaId)
      )
    }
    return query.paginate(pagina, porPagina)
  }

  /** Regista a ocorrência e os envolvidos na mesma transacção. */
  async store({ auth, request, response }: HttpContext) {
    const {
      alunos = [],
      ocorrida_em: dataInformada,
      ...dados
    } = await request.validateUsing(ocorrenciaValidator)
    const ocorridaEm = dataDoFacto(dataInformada)
    const criadaPorId = auth.getUserOrFail().id
    const ocorrencia = await db.transaction(async (trx) => {
      const registo = await Ocorrencia.create(
        { ...dados, ocorridaEm, criadaPorId },
        { client: trx }
      )
      await sincronizarEnvolvidos(registo.id, alunos, trx)
      return registo
    })
    return response.created(ocorrencia)
  }

  /** Mostra a ocorrência, os alunos envolvidos e as medidas de cada um. */
  async show({ params }: HttpContext) {
    const ocorrencia = await Ocorrencia.query()
      .where('id', params.id)
      .preload('autor', (autor) => autor.select('id', 'full_name'))
      .preload('envolvidos', (envolvidos) =>
        envolvidos.orderBy('id').preload('aluno').preload('turmaNaOcorrencia').preload('medidas')
      )
      .firstOrFail()
    return { ...ocorrencia.serialize(), autor: { nome: ocorrencia.autor.fullName } }
  }

  /** Actualiza a ocorrência sem alterar a autoria e sincroniza os envolvidos quando indicados. */
  async update({ params, request }: HttpContext) {
    const {
      alunos,
      ocorrida_em: dataInformada,
      ...dados
    } = await request.validateUsing(ocorrenciaValidator)
    const ocorridaEm = dataDoFacto(dataInformada)
    return db.transaction(async (trx) => {
      const ocorrencia = await Ocorrencia.query({ client: trx })
        .where('id', params.id)
        .forUpdate()
        .firstOrFail()
      if (alunos !== undefined) await sincronizarEnvolvidos(ocorrencia.id, alunos, trx)
      return ocorrencia.merge({ ...dados, ocorridaEm }).save()
    })
  }
}
