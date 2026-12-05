import type { HttpContext } from '@adonisjs/core/http'
import { Exception } from '@adonisjs/core/exceptions'
import db from '@adonisjs/lucid/services/db'
import Aluno from '#models/aluno'
import Coordenador from '#models/coordenador'
import Matricula from '#models/matricula'
import Ocorrencia from '#models/ocorrencia'
import Turma from '#models/turma'
import User from '#models/user'
import { routeId, toApiRecord, validateBody } from '#services/api'

type CoordenadorInput = {
  id_usuario: number
  area_coordenacao: string
}

export default class CoordenadoresController {
  async index({ response }: HttpContext) {
    const coordenadores = await Coordenador.all()
    return response.ok(coordenadores.map(toApiRecord))
  }

  async store({ request, response }: HttpContext) {
    const input = validateBody<CoordenadorInput>(request, {
      id_usuario: 'integer',
      area_coordenacao: 'string',
    })

    const coordenador = await db.transaction(async (trx) => {
      const user = await User.query({ client: trx })
        .where('id', input.id_usuario)
        .forUpdate()
        .firstOrFail()
      if (user.userType !== 'USER' || user.status !== 'ACTIVE') {
        throw new Exception(
          'Apenas utilizadores activos com perfil USER podem ser promovidos.',
          { status: 409 }
        )
      }

      const existing = await Coordenador.query({ client: trx })
        .where('idUsuario', input.id_usuario)
        .first()
      if (existing) {
        throw new Exception('Este utilizador já possui perfil de coordenador.', {
          status: 409,
        })
      }

      user.userType = 'COORDENADOR'
      user.useTransaction(trx)
      await user.save()

      const coordinator = new Coordenador()
      coordinator.idUsuario = user.id
      coordinator.areaCoordenacao = input.area_coordenacao
      coordinator.useTransaction(trx)
      await coordinator.save()
      return coordinator
    })
    return response.created(toApiRecord(coordenador))
  }

  async show({ request, response }: HttpContext) {
    const coordenador = await Coordenador.findOrFail(routeId(request.param('id_usuario')))
    return response.ok(toApiRecord(coordenador))
  }

  async update({ request, response }: HttpContext) {
    const coordenador = await Coordenador.findOrFail(routeId(request.param('id_usuario')))
    const input = validateBody<{ area_coordenacao: string }>(request, {
      area_coordenacao: 'string',
    })
    coordenador.areaCoordenacao = input.area_coordenacao
    await coordenador.save()
    return response.ok(toApiRecord(coordenador))
  }

  async destroy({ request, response }: HttpContext) {
    const idUsuario = routeId(request.param('id_usuario'))
    await db.transaction(async (trx) => {
      const user = await User.query({ client: trx })
        .where('id', idUsuario)
        .forUpdate()
        .firstOrFail()
      const coordenador = await Coordenador.query({ client: trx })
        .where('idUsuario', idUsuario)
        .forUpdate()
        .firstOrFail()
      const referencias = await Promise.all([
        Aluno.query({ client: trx }).where('idCoordenador', idUsuario).first(),
        Matricula.query({ client: trx }).where('idCoordenador', idUsuario).first(),
        Ocorrencia.query({ client: trx }).where('idCoordenador', idUsuario).first(),
        Turma.query({ client: trx }).where('idCoordenador', idUsuario).first(),
      ])
      if (referencias.some(Boolean)) {
        throw new Exception(
          'O perfil não pode ser removido enquanto existirem registos académicos associados.',
          { status: 409 }
        )
      }

      user.userType = 'USER'
      user.useTransaction(trx)
      coordenador.useTransaction(trx)
      await user.save()
      await coordenador.delete()
    })
    return response.status(204).send(null)
  }
}
