import type { HttpContext } from '@adonisjs/core/http'
import Funcionario from '#models/funcionario'
import { routeId, toApiRecord, validateBody } from '#services/api'

type FuncionarioInput = {
  id_pessoa: number
  cargo: string
  departamento: string
}

const funcionarioRules = {
  id_pessoa: 'integer',
  cargo: 'string',
  departamento: 'string',
} as const

export default class FuncionariosController {
  async index({ response }: HttpContext) {
    const funcionarios = await Funcionario.all()
    return response.ok(funcionarios.map(toApiRecord))
  }

  async store({ request, response }: HttpContext) {
    const input = validateBody<FuncionarioInput>(request, funcionarioRules)
    const funcionario = await Funcionario.create({
      idPessoa: input.id_pessoa,
      cargo: input.cargo,
      departamento: input.departamento,
    })
    return response.created(toApiRecord(funcionario))
  }

  async show({ request, response }: HttpContext) {
    const funcionario = await Funcionario.findOrFail(routeId(request.param('id')))
    return response.ok(toApiRecord(funcionario))
  }

  async update({ request, response }: HttpContext) {
    const funcionario = await Funcionario.findOrFail(routeId(request.param('id')))
    const input = validateBody<FuncionarioInput>(request, funcionarioRules)
    funcionario.idPessoa = input.id_pessoa
    funcionario.cargo = input.cargo
    funcionario.departamento = input.departamento
    await funcionario.save()
    return response.ok(toApiRecord(funcionario))
  }

  async destroy({ request, response }: HttpContext) {
    const funcionario = await Funcionario.findOrFail(routeId(request.param('id')))
    await funcionario.delete()
    return response.status(204).send(null)
  }
}
