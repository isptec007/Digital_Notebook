import type { HttpContext } from '@adonisjs/core/http'
import hash from '@adonisjs/core/services/hash'
import db from '@adonisjs/lucid/services/db'
import { Exception } from '@adonisjs/core/exceptions'
import { routeId, toApiUser, validateBody } from '#services/api'
import Coordenador from '#models/coordenador'
import User from '#models/user'

export default class UsersController {
  async index({ response }: HttpContext) {
    const users = await User.all()
    return response.ok(users.map(toApiUser))
  }

  async store({ request, response }: HttpContext) {
    const input = validateBody<{
      nome: string
      username: string
      email: string
      password: string
    }>(request, {
      nome: 'string',
      username: 'string',
      email: 'email',
      password: 'string',
    })

    const user = await User.create({
      fullName: input.nome,
      username: input.username,
      email: input.email,
      password: await hash.make(input.password),
      userType: 'USER',
      status: 'ACTIVE',
    })

    const accessToken = await User.accessTokens.create(user)
    return response.created({
      user: toApiUser(user),
      token: accessToken.value!.release(),
      type: 'Bearer',
    })
  }

  async show({ request, response }: HttpContext) {
    const user = await User.findOrFail(routeId(request.param('id')))
    return response.ok(toApiUser(user))
  }

  async update({ request, response }: HttpContext) {
    const input = validateBody<{
      nome?: string
      username?: string
      email?: string
    }>(request, {
      nome: 'optionalString',
      username: 'optionalString',
      email: 'optionalEmail',
    })
    const hasInput = Object.keys(input).length > 0
    if (!hasInput) {
      throw new Exception('Informe pelo menos um campo para atualizar.', { status: 422 })
    }

    const user = await User.findOrFail(routeId(request.param('id')))

    if (input.nome !== undefined) user.fullName = input.nome
    if (input.username !== undefined) user.username = input.username
    if (input.email !== undefined) user.email = input.email
    await user.save()

    return response.ok(toApiUser(user))
  }

  async destroy({ request, response }: HttpContext) {
    const user = await User.findOrFail(routeId(request.param('id')))
    await user.delete()
    return response.status(204).send(null)
  }

  async me({ auth, response }: HttpContext) {
    return response.ok(toApiUser(auth.getUserOrFail()))
  }

  async updateMe({ auth, request, response }: HttpContext) {
    const input = validateBody<{ nome?: string; username?: string; email?: string }>(request, {
      nome: 'optionalString',
      username: 'optionalString',
      email: 'optionalEmail',
    })
    if (Object.keys(input).length === 0) {
      throw new Exception('Informe pelo menos um campo para atualizar.', { status: 422 })
    }

    const user = auth.getUserOrFail()
    if (input.nome !== undefined) user.fullName = input.nome
    if (input.username !== undefined) user.username = input.username
    if (input.email !== undefined) user.email = input.email
    await user.save()
    return response.ok(toApiUser(user))
  }

  async updateRole({ params, request, response }: HttpContext) {
    const input = validateBody<{
      tipo?: 'ADMIN' | 'USER'
      estado?: 'ACTIVE' | 'INACTIVE' | 'SUSPENDED'
    }>(request, {
      tipo: 'optionalAdminUserType',
      estado: 'optionalUserStatus',
    })
    if (Object.keys(input).length === 0) {
      throw new Exception('Informe tipo ou estado.', { status: 422 })
    }
    const user = await db.transaction(async (trx) => {
      const target = await User.query({ client: trx })
        .where('id', routeId(params.id_usuario))
        .forUpdate()
        .firstOrFail()
      if (input.tipo !== undefined) {
        const coordinator = await Coordenador.query({ client: trx })
          .where('idUsuario', target.id)
          .first()
        if (coordinator) {
          throw new Exception(
            'Remova o perfil de coordenador antes de alterar o tipo do utilizador.',
            { status: 409 }
          )
        }
        target.userType = input.tipo
      }
      if (input.estado !== undefined) {
        target.status = input.estado
        if (input.estado !== 'ACTIVE') {
          await trx.from('auth_access_tokens').where('tokenable_id', target.id).delete()
        }
      }
      target.useTransaction(trx)
      await target.save()
      return target
    })
    return response.ok(toApiUser(user))
  }
}
