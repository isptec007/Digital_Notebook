import type { HttpContext } from '@adonisjs/core/http'
import { DateTime } from 'luxon'
import Testemunho from '#models/testemunho'
import { routeId, toApiRecord, validateBody } from '#services/api'

type TestemunhoInput = {
  id_ocorrencia: number
  id_pessoa: number
  data: string
  texto: string
}

const testemunhoRules = {
  id_ocorrencia: 'integer',
  id_pessoa: 'integer',
  data: 'date',
  texto: 'string',
} as const

export default class TestemunhosController {
  async index({ response }: HttpContext) {
    const testemunhos = await Testemunho.all()
    return response.ok(testemunhos.map(toApiRecord))
  }

  async store({ request, response }: HttpContext) {
    const input = validateBody<TestemunhoInput>(request, testemunhoRules)
    const testemunho = await Testemunho.create({
      idOcorrencia: input.id_ocorrencia,
      idPessoa: input.id_pessoa,
      data: DateTime.fromISO(input.data),
      texto: input.texto,
    })
    return response.created(toApiRecord(testemunho))
  }

  async show({ request, response }: HttpContext) {
    const testemunho = await Testemunho.findOrFail(routeId(request.param('id')))
    return response.ok(toApiRecord(testemunho))
  }

  async update({ request, response }: HttpContext) {
    const testemunho = await Testemunho.findOrFail(routeId(request.param('id')))
    const input = validateBody<TestemunhoInput>(request, testemunhoRules)
    testemunho.idOcorrencia = input.id_ocorrencia
    testemunho.idPessoa = input.id_pessoa
    testemunho.data = DateTime.fromISO(input.data)
    testemunho.texto = input.texto
    await testemunho.save()
    return response.ok(toApiRecord(testemunho))
  }

  async destroy({ request, response }: HttpContext) {
    const testemunho = await Testemunho.findOrFail(routeId(request.param('id')))
    await testemunho.delete()
    return response.status(204).send(null)
  }
}
