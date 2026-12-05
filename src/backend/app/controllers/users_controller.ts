import type { HttpContext } from '@adonisjs/core/http'
import hash from '@adonisjs/core/services/hash'
import { Exception } from '@adonisjs/core/exceptions'
import { requireAdmin, routeId, toApiUser, validateBody } from '#services/api'
import User from '#models/user'
//import { DbAccessTokensProvider } from '@adonisjs/auth/access'

export default class UsersController {
  async index({ response }: HttpContext) {
    const users = await User.all()
    return response.ok(users.map(toApiUser))
  }

 
async store({ request, response }: HttpContext) {
  // 1. Validar os dados recebidos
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

  // 2. Criar o utilizador
  const user = await User.create({
    fullName: input.nome,
    username: input.username,
    email: input.email,
    password: await hash.make(input.password),
    userType: 'USER',
    status: 'ACTIVE',
  })

  // 3. Gerar Access Token
const accessToken = await User.accessTokens.create(user)
  // 4. Retornar utilizador e token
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

  async update({ request, response, auth }: HttpContext) {
    const input = validateBody<{
      nome?: string
      username?: string
      email?: string
      tipo?: 'ADMIN' | 'USER'
      estado?: 'ACTIVE' | 'INACTIVE' | 'SUSPENDED'
    }>(request, {
      nome: 'optionalString',
      username: 'optionalString',
      email: 'optionalEmail',
      tipo: 'optionalUserType',
      estado: 'optionalUserStatus',
    })
    const hasInput = Object.keys(input).length > 0
    if (!hasInput) {
      throw new Exception('Informe pelo menos um campo para atualizar.', { status: 422 })
    }

    const currentUser = auth.getUserOrFail()
    const user = await User.findOrFail(routeId(request.param('id')))
    if (currentUser.id !== user.id || input.tipo || input.estado) {
      requireAdmin(currentUser.userType)
    }

    if (input.nome !== undefined) user.fullName = input.nome
    if (input.username !== undefined) user.username = input.username
    if (input.email !== undefined) user.email = input.email
    if (input.tipo !== undefined) user.userType = input.tipo
    if (input.estado !== undefined) user.status = input.estado
    await user.save()

    return response.ok(toApiUser(user))
  }

  async destroy({ request, response, auth }: HttpContext) {
    const currentUser = auth.getUserOrFail()
    const user = await User.findOrFail(routeId(request.param('id')))
    if (currentUser.id !== user.id) {
      requireAdmin(currentUser.userType)
    }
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

  async updateRole({ auth, params, request, response }: HttpContext) {
    const currentUser = auth.getUserOrFail()
    requireAdmin(currentUser.userType)
    const input = validateBody<{
      tipo?: 'ADMIN' | 'USER'
      estado?: 'ACTIVE' | 'INACTIVE' | 'SUSPENDED'
    }>(request, {
      tipo: 'optionalUserType',
      estado: 'optionalUserStatus',
    })
    if (Object.keys(input).length === 0) {
      throw new Exception('Informe tipo ou estado.', { status: 422 })
    }
    const user = await User.findOrFail(routeId(params.id_usuario))
    if (input.tipo !== undefined) user.userType = input.tipo
    if (input.estado !== undefined) user.status = input.estado
    await user.save()
    return response.ok(toApiUser(user))
  }
}
