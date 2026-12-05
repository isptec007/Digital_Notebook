import type { HttpContext } from '@adonisjs/core/http'
import Pessoa from '#models/pessoa'
import { routeId, toApiRecord, validateBody } from '#services/api'
import { DateTime } from 'luxon'

type PessoaInput = {
  nome: string
  data_nascimento: string
  genero: string
  telefone?: string | null
  email?: string | null
  papel: string
}

const pessoaRules = {
  nome: 'string',
  data_nascimento: 'date',
  genero: 'string',
  telefone: 'optionalNullableString',
  email: 'optionalNullableEmail',
  papel: 'string',
} as const

export default class PessoasController {
  async index({ response }: HttpContext) {
    const pessoas = await Pessoa.all()
    return response.ok(pessoas.map(toApiRecord))
  }

  async store({ request, response }: HttpContext) {
    const input = validateBody<PessoaInput>(request, pessoaRules)
    const pessoa = await Pessoa.create({
      nome: input.nome,
      dataNascimento: DateTime.fromISO(input.data_nascimento),
      genero: input.genero,
      telefone: input.telefone ?? null,
      email: input.email ?? null,
      papel: input.papel,
    })
    return response.created(toApiRecord(pessoa))
  }

  async show({ request, response }: HttpContext) {
    const pessoa = await Pessoa.findOrFail(routeId(request.param('id')))
    return response.ok(toApiRecord(pessoa))
  }

  async update({ request, response }: HttpContext) {
    const pessoa = await Pessoa.findOrFail(routeId(request.param('id')))
    const input = validateBody<PessoaInput>(request, pessoaRules)
    pessoa.nome = input.nome
    pessoa.dataNascimento = DateTime.fromISO(input.data_nascimento)
    pessoa.genero = input.genero
    pessoa.telefone = input.telefone ?? null
    pessoa.email = input.email ?? null
    pessoa.papel = input.papel
    await pessoa.save()
    return response.ok(toApiRecord(pessoa))
  }

  async destroy({ request, response }: HttpContext) {
    const pessoa = await Pessoa.findOrFail(routeId(request.param('id')))
    await pessoa.delete()
    return response.status(204).send(null)
  }
}
