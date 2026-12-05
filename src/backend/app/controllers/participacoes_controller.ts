import type { HttpContext } from '@adonisjs/core/http'
import db from '@adonisjs/lucid/services/db'
import { Exception } from '@adonisjs/core/exceptions'
import Participacao from '#models/participacao'
import { routeId, toApiRecord, validateBody } from '#services/api'

type ParticipacaoInput = {
  id_ocorrencia: number
  id_pessoa: number
  papel_na_ocorrencia: string
}

const participacaoRules = {
  id_ocorrencia: 'integer',
  id_pessoa: 'integer',
  papel_na_ocorrencia: 'string',
} as const

export default class ParticipacoesController {
  async index({ response }: HttpContext) {
    const participacoes = await Participacao.all()
    return response.ok(participacoes.map(toApiRecord))
  }

  async store({ request, response }: HttpContext) {
    const input = validateBody<ParticipacaoInput>(request, participacaoRules)
    const existing = await Participacao.query()
      .where('idOcorrencia', input.id_ocorrencia)
      .where('idPessoa', input.id_pessoa)
      .first()
    if (existing) {
      throw new Exception('A pessoa já participa nesta ocorrência.', { status: 422 })
    }

    const participacao = await Participacao.create({
      idOcorrencia: input.id_ocorrencia,
      idPessoa: input.id_pessoa,
      papelNaOcorrencia: input.papel_na_ocorrencia,
    })
    return response.created(toApiRecord(participacao))
  }

  async show({ request, response }: HttpContext) {
    const occurrenceId = routeId(request.param('id_ocorrencia'))
    const personId = routeId(request.param('id_pessoa'))
    const participacao = await Participacao.query()
      .where('idOcorrencia', occurrenceId)
      .where('idPessoa', personId)
      .firstOrFail()
    return response.ok(toApiRecord(participacao))
  }

  async destroy({ request, response }: HttpContext) {
    const occurrenceId = routeId(request.param('id_ocorrencia'))
    const personId = routeId(request.param('id_pessoa'))
    const deleted = await db
      .from('participacoes')
      .where('id_ocorrencia', occurrenceId)
      .where('id_pessoa', personId)
      .delete()
    if (!deleted) {
      throw new Exception('Participação não encontrada.', { status: 404 })
    }
    return response.status(204).send(null)
  }
}
