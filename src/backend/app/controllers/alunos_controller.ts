import type { HttpContext } from '@adonisjs/core/http'
import { routeId, toApiRecord, validateBody } from '#services/api'
import Aluno from '#models/aluno'

type AlunoInput = {
  id_pessoa: number
  numero_processo: string
  id_encarregado: number
  id_coordenador: number
}

const alunoRules = {
  id_pessoa: 'integer',
  numero_processo: 'string',
  id_encarregado: 'integer',
  id_coordenador: 'integer',
} as const

export default class AlunosController {
  async index({ response }: HttpContext) {
    const alunos = await Aluno.all()
    return response.ok(alunos.map(toApiRecord))
  }

  async store({ request, response }: HttpContext) {
    const input = validateBody<AlunoInput>(request, alunoRules)
    const aluno = await Aluno.create({
      idPessoa: input.id_pessoa,
      numeroProcesso: input.numero_processo,
      idEncarregado: input.id_encarregado,
      idCoordenador: input.id_coordenador,
    })
    return response.created(toApiRecord(aluno))
  }

  async show({ request, response }: HttpContext) {
    const aluno = await Aluno.findOrFail(routeId(request.param('id')))
    return response.ok(toApiRecord(aluno))
  }

  async update({ request, response }: HttpContext) {
    const aluno = await Aluno.findOrFail(routeId(request.param('id')))
    const input = validateBody<AlunoInput>(request, alunoRules)
    aluno.idPessoa = input.id_pessoa
    aluno.numeroProcesso = input.numero_processo
    aluno.idEncarregado = input.id_encarregado
    aluno.idCoordenador = input.id_coordenador
    await aluno.save()
    return response.ok(toApiRecord(aluno))
  }

  async destroy({ request, response }: HttpContext) {
    const aluno = await Aluno.findOrFail(routeId(request.param('id')))
    await aluno.delete()
    return response.status(204).send(null)
  }
}
