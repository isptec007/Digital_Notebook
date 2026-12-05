import type { HttpContext } from '@adonisjs/core/http'
import { Exception } from '@adonisjs/core/exceptions'
import User from '#models/user'
import { toApiUser, validateBody } from '#services/api'

export default class AuthController {
  async login({ request, response, auth }: HttpContext) {
    const { email, password } = validateBody<{ email: string; password: string }>(request, {
      email: 'email',
      password: 'string',
    })
    const user = await User.verifyCredentials(email, password)
    if (user.status !== 'ACTIVE') {
      throw new Exception('Esta conta está inactiva.', { status: 401 })
    }
    const token = await auth.use('api').createToken(user)

    return response.ok({
      message: 'Login realizado com sucesso',
      user: toApiUser(user),
      token: token.value!.release(),
    })
  }

  async logout({ auth, response }: HttpContext) {
    await auth.use('api').invalidateToken()

    return response.ok({ message: 'Sessão terminada com sucesso' })
  }

  async me({ auth, response }: HttpContext) {
    const user = auth.getUserOrFail()

    return response.ok(toApiUser(user))
  }
}
