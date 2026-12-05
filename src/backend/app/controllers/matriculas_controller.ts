import type { HttpContext } from '@adonisjs/core/http'
import { DateTime } from 'luxon'
import Matricula from '#models/matricula'
import { routeId, toApiRecord, validateBody } from '#services/api'

type MatriculaInput = {
  data_matricula: string
  ano_lectivo: string
  estado: string
  id_aluno: number
  id_turma: number
  id_coordenador: number
}

const matriculaRules = {
  data_matricula: 'date',
  ano_lectivo: 'string',
  estado: 'string',
  id_aluno: 'integer',
  id_turma: 'integer',
  id_coordenador: 'integer',
} as const

export default class MatriculasController {
  async index({ response }: HttpContext) {
    const matriculas = await Matricula.all()
    return response.ok(matriculas.map(toApiRecord))
  }

  async store({ request, response }: HttpContext) {
    const input = validateBody<MatriculaInput>(request, matriculaRules)
    const matricula = await Matricula.create({
      dataMatricula: DateTime.fromISO(input.data_matricula),
      anoLectivo: input.ano_lectivo,
      estado: input.estado,
      idAluno: input.id_aluno,
      idTurma: input.id_turma,
      idCoordenador: input.id_coordenador,
    })
    return response.created(toApiRecord(matricula))
  }

  async show({ request, response }: HttpContext) {
    const matricula = await Matricula.findOrFail(routeId(request.param('id')))
    return response.ok(toApiRecord(matricula))
  }

  async update({ request, response }: HttpContext) {
    const matricula = await Matricula.findOrFail(routeId(request.param('id')))
    const input = validateBody<MatriculaInput>(request, matriculaRules)
    matricula.dataMatricula = DateTime.fromISO(input.data_matricula)
    matricula.anoLectivo = input.ano_lectivo
    matricula.estado = input.estado
    matricula.idAluno = input.id_aluno
    matricula.idTurma = input.id_turma
    matricula.idCoordenador = input.id_coordenador
    await matricula.save()
    return response.ok(toApiRecord(matricula))
  }

  async destroy({ request, response }: HttpContext) {
    const matricula = await Matricula.findOrFail(routeId(request.param('id')))
    await matricula.delete()
    return response.status(204).send(null)
  }
}
