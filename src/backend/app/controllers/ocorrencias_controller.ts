import type { HttpContext } from '@adonisjs/core/http'
import { DateTime } from 'luxon'
import Ocorrencia from '#models/ocorrencia'
import { routeId, toApiRecord, validateBody } from '#services/api'

type OcorrenciaInput = {
  data: string
  hora: string
  local: string
  tipo: string
  gravidade: string
  descricao: string
  estado: string
  id_coordenador: number
}

const ocorrenciaRules = {
  data: 'date',
  hora: 'time',
  local: 'string',
  tipo: 'string',
  gravidade: 'string',
  descricao: 'string',
  estado: 'string',
  id_coordenador: 'integer',
} as const

export default class OcorrenciasController {
  async index({ response }: HttpContext) {
    const ocorrencias = await Ocorrencia.all()
    return response.ok(ocorrencias.map(toApiRecord))
  }

  async store({ request, response }: HttpContext) {
    const input = validateBody<OcorrenciaInput>(request, ocorrenciaRules)
    const ocorrencia = await Ocorrencia.create({
      data: DateTime.fromISO(input.data),
      hora: input.hora,
      local: input.local,
      tipo: input.tipo,
      gravidade: input.gravidade,
      descricao: input.descricao,
      estado: input.estado,
      idCoordenador: input.id_coordenador,
    })
    return response.created(toApiRecord(ocorrencia))
  }

  async show({ request, response }: HttpContext) {
    const ocorrencia = await Ocorrencia.findOrFail(routeId(request.param('id')))
    return response.ok(toApiRecord(ocorrencia))
  }

  async update({ request, response }: HttpContext) {
    const ocorrencia = await Ocorrencia.findOrFail(routeId(request.param('id')))
    const input = validateBody<OcorrenciaInput>(request, ocorrenciaRules)
    ocorrencia.data = DateTime.fromISO(input.data)
    ocorrencia.hora = input.hora
    ocorrencia.local = input.local
    ocorrencia.tipo = input.tipo
    ocorrencia.gravidade = input.gravidade
    ocorrencia.descricao = input.descricao
    ocorrencia.estado = input.estado
    ocorrencia.idCoordenador = input.id_coordenador
    await ocorrencia.save()
    return response.ok(toApiRecord(ocorrencia))
  }

  async destroy({ request, response }: HttpContext) {
    const ocorrencia = await Ocorrencia.findOrFail(routeId(request.param('id')))
    await ocorrencia.delete()
    return response.status(204).send(null)
  }
}
