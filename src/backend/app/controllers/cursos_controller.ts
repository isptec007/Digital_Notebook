import type { HttpContext } from '@adonisjs/core/http'
import Curso from '#models/curso'
import { routeId, toApiRecord, validateBody } from '#services/api'

type CursoInput = {
  nome: string
  duracao_anos: number
  area: string
}

const cursoRules = {
  nome: 'string',
  duracao_anos: 'integer',
  area: 'string',
} as const

export default class CursosController {
  async index({ response }: HttpContext) {
    const cursos = await Curso.all()
    return response.ok(cursos.map(toApiRecord))
  }

  async store({ request, response }: HttpContext) {
    const input = validateBody<CursoInput>(request, cursoRules)
    const curso = await Curso.create({
      nome: input.nome,
      duracaoAnos: input.duracao_anos,
      area: input.area,
    })
    return response.created(toApiRecord(curso))
  }

  async show({ request, response }: HttpContext) {
    const curso = await Curso.findOrFail(routeId(request.param('id')))
    return response.ok(toApiRecord(curso))
  }

  async update({ request, response }: HttpContext) {
    const curso = await Curso.findOrFail(routeId(request.param('id')))
    const input = validateBody<CursoInput>(request, cursoRules)
    curso.nome = input.nome
    curso.duracaoAnos = input.duracao_anos
    curso.area = input.area
    await curso.save()
    return response.ok(toApiRecord(curso))
  }

  async destroy({ request, response }: HttpContext) {
    const curso = await Curso.findOrFail(routeId(request.param('id')))
    await curso.delete()
    return response.status(204).send(null)
  }
}
