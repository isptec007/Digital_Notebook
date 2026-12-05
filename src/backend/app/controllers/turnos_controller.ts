import type { HttpContext } from '@adonisjs/core/http'
import Turno from '#models/turno'
import { routeId, toApiRecord, validateBody } from '#services/api'

type TurnoInput = {
  designacao: string
  hora_inicio: string
  hora_fim: string
}

const turnoRules = {
  designacao: 'string',
  hora_inicio: 'time',
  hora_fim: 'time',
} as const

export default class TurnosController {
  async index({ response }: HttpContext) {
    const turnos = await Turno.all()
    return response.ok(turnos.map(toApiRecord))
  }

  async store({ request, response }: HttpContext) {
    const input = validateBody<TurnoInput>(request, turnoRules)
    const turno = await Turno.create({
      designacao: input.designacao,
      horaInicio: input.hora_inicio,
      horaFim: input.hora_fim,
    })
    return response.created(toApiRecord(turno))
  }

  async show({ request, response }: HttpContext) {
    const turno = await Turno.findOrFail(routeId(request.param('id')))
    return response.ok(toApiRecord(turno))
  }

  async update({ request, response }: HttpContext) {
    const turno = await Turno.findOrFail(routeId(request.param('id')))
    const input = validateBody<TurnoInput>(request, turnoRules)
    turno.designacao = input.designacao
    turno.horaInicio = input.hora_inicio
    turno.horaFim = input.hora_fim
    await turno.save()
    return response.ok(toApiRecord(turno))
  }

  async destroy({ request, response }: HttpContext) {
    const turno = await Turno.findOrFail(routeId(request.param('id')))
    await turno.delete()
    return response.status(204).send(null)
  }
}
