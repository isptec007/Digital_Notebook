import type { HttpContext } from '@adonisjs/core/http'
import Encarregado from '#models/encarregado'
import { routeId, toApiRecord, validateBody } from '#services/api'

type EncarregadoInput = {
  nome: string
  parentesco: string
  telefone?: string | null
  email?: string | null
  morada?: string | null
  profissao?: string | null
}

const encarregadoRules = {
  nome: 'string',
  parentesco: 'string',
  telefone: 'optionalNullableString',
  email: 'optionalNullableEmail',
  morada: 'optionalNullableString',
  profissao: 'optionalNullableString',
} as const

export default class EncarregadosController {
  async index({ response }: HttpContext) {
    const encarregados = await Encarregado.all()
    return response.ok(encarregados.map(toApiRecord))
  }

  async store({ request, response }: HttpContext) {
    const input = validateBody<EncarregadoInput>(request, encarregadoRules)
    const encarregado = await Encarregado.create({
      nome: input.nome,
      parentesco: input.parentesco,
      telefone: input.telefone ?? null,
      email: input.email ?? null,
      morada: input.morada ?? null,
      profissao: input.profissao ?? null,
    })
    return response.created(toApiRecord(encarregado))
  }

  async show({ request, response }: HttpContext) {
    const encarregado = await Encarregado.findOrFail(routeId(request.param('id')))
    return response.ok(toApiRecord(encarregado))
  }

  async update({ request, response }: HttpContext) {
    const encarregado = await Encarregado.findOrFail(routeId(request.param('id')))
    const input = validateBody<EncarregadoInput>(request, encarregadoRules)
    encarregado.nome = input.nome
    encarregado.parentesco = input.parentesco
    encarregado.telefone = input.telefone ?? null
    encarregado.email = input.email ?? null
    encarregado.morada = input.morada ?? null
    encarregado.profissao = input.profissao ?? null
    await encarregado.save()
    return response.ok(toApiRecord(encarregado))
  }

  async destroy({ request, response }: HttpContext) {
    const encarregado = await Encarregado.findOrFail(routeId(request.param('id')))
    await encarregado.delete()
    return response.status(204).send(null)
  }
}
