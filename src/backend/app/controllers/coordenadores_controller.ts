import type { HttpContext } from '@adonisjs/core/http'
import { Exception } from '@adonisjs/core/exceptions'
import Coordenador from '#models/coordenador'
import User from '#models/user'
import { requireAdmin, routeId, toApiRecord, validateBody } from '#services/api'

type CoordenadorInput = {
  id_usuario: number
  area_coordenacao: string
}

export default class CoordenadoresController {
  async index({ response }: HttpContext) {
    const coordenadores = await Coordenador.all()
    return response.ok(coordenadores.map(toApiRecord))
  }

  async store({ auth, request, response }: HttpContext) {
    requireAdmin(auth.getUserOrFail().userType)
    const input = validateBody<CoordenadorInput>(request, {
      id_usuario: 'integer',
      area_coordenacao: 'string',
    })
    await User.findOrFail(input.id_usuario)

    const existing = await Coordenador.find(input.id_usuario)
    if (existing) {
      throw new Exception('Este utilizador já possui perfil de coordenador.', { status: 409 })
    }

    const coordenador = await Coordenador.create({
      idUsuario: input.id_usuario,
      areaCoordenacao: input.area_coordenacao,
    })
    return response.created(toApiRecord(coordenador))
  }

  async show({ request, response }: HttpContext) {
    const coordenador = await Coordenador.findOrFail(routeId(request.param('id_usuario')))
    return response.ok(toApiRecord(coordenador))
  }

  async update({ auth, request, response }: HttpContext) {
    requireAdmin(auth.getUserOrFail().userType)
    const coordenador = await Coordenador.findOrFail(routeId(request.param('id_usuario')))
    const input = validateBody<{ area_coordenacao: string }>(request, {
      area_coordenacao: 'string',
    })
    coordenador.areaCoordenacao = input.area_coordenacao
    await coordenador.save()
    return response.ok(toApiRecord(coordenador))
  }

  async destroy({ auth, request, response }: HttpContext) {
    requireAdmin(auth.getUserOrFail().userType)
    const coordenador = await Coordenador.findOrFail(routeId(request.param('id_usuario')))
    await coordenador.delete()
    return response.status(204).send(null)
  }
}
