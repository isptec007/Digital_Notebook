import type { HttpContext } from '@adonisjs/core/http'
import db from '@adonisjs/lucid/services/db'
import { Exception } from '@adonisjs/core/exceptions'
import Turma from '#models/turma'
import Turno from '#models/turno'
import { routeId, toApiRecord, validateBody } from '#services/api'

type TurmaInput = {
  nome: string
  ano_lectivo: string
  sala: string
  id_curso: number
  id_coordenador: number
}

const turmaRules = {
  nome: 'string',
  ano_lectivo: 'string',
  sala: 'string',
  id_curso: 'integer',
  id_coordenador: 'integer',
} as const

export default class TurmasController {
  async index({ response }: HttpContext) {
    const turmas = await Turma.all()
    return response.ok(turmas.map(toApiRecord))
  }

  async store({ request, response }: HttpContext) {
    const input = validateBody<TurmaInput>(request, turmaRules)
    const turma = await Turma.create({
      nome: input.nome,
      anoLectivo: input.ano_lectivo,
      sala: input.sala,
      idCurso: input.id_curso,
      idCoordenador: input.id_coordenador,
    })
    return response.created(toApiRecord(turma))
  }

  async show({ request, response }: HttpContext) {
    const turma = await Turma.findOrFail(routeId(request.param('id')))
    return response.ok(toApiRecord(turma))
  }

  async update({ request, response }: HttpContext) {
    const turma = await Turma.findOrFail(routeId(request.param('id')))
    const input = validateBody<TurmaInput>(request, turmaRules)
    turma.nome = input.nome
    turma.anoLectivo = input.ano_lectivo
    turma.sala = input.sala
    turma.idCurso = input.id_curso
    turma.idCoordenador = input.id_coordenador
    await turma.save()
    return response.ok(toApiRecord(turma))
  }

  async destroy({ request, response }: HttpContext) {
    const turma = await Turma.findOrFail(routeId(request.param('id')))
    await turma.delete()
    return response.status(204).send(null)
  }

  async indexTurnos({ params, response }: HttpContext) {
    const turmaId = routeId(params.id_turma)
    await Turma.findOrFail(turmaId)
    const turnos = await Turno.query()
      .join('turma_turnos', 'turnos.id_turno', 'turma_turnos.id_turno')
      .where('turma_turnos.id_turma', turmaId)
      .select('turnos.*')
    return response.ok(turnos.map(toApiRecord))
  }

  async storeTurno({ params, request, response }: HttpContext) {
    const turmaId = routeId(params.id_turma)
    const turma = await Turma.findOrFail(turmaId)
    const { id_turno: turnoId } = validateBody<{ id_turno: number }>(request, {
      id_turno: 'integer',
    })
    const turno = await Turno.findOrFail(turnoId)
    const existing = await db
      .from('turma_turnos')
      .where('id_turma', turma.idTurma)
      .where('id_turno', turno.idTurno)
      .first()
    if (existing) {
      throw new Exception('O turno já está associado à turma.', { status: 422 })
    }

    await db.table('turma_turnos').insert({
      id_turma: turma.idTurma,
      id_turno: turno.idTurno,
    })
    return response.created({ id_turma: turma.idTurma, id_turno: turno.idTurno })
  }

  async destroyTurno({ params, response }: HttpContext) {
    const turmaId = routeId(params.id_turma)
    const turnoId = routeId(params.id_turno)
    const deleted = await db
      .from('turma_turnos')
      .where('id_turma', turmaId)
      .where('id_turno', turnoId)
      .delete()
    if (!deleted) {
      throw new Exception('Associação turma-turno não encontrada.', { status: 404 })
    }
    return response.status(204).send(null)
  }
}
