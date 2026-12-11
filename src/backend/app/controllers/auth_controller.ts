import type { HttpContext } from '@adonisjs/core/http'
import { Exception } from '@adonisjs/core/exceptions'
import User from '#models/user'
import { loginValidator } from '#validators/mvp'

/** Expõe apenas os dados públicos da conta autenticada. */
function dadosDoUtilizador(user: User) {
  return {
    id_usuario: user.id,
    nome: user.fullName,
    username: user.username,
    email: user.email,
    tipo: user.userType,
    estado: user.status,
  }
}

export default class AuthController {
  /** Valida as credenciais e emite um token para uma conta autorizada. */
  async login({ request, response, auth }: HttpContext) {
    const { email, password } = await request.validateUsing(loginValidator)
    const user = await User.verifyCredentials(email, password)
    if (!user.podeAcederAoMvp) {
      throw new Exception('Esta conta está inactiva ou não tem acesso à Caderneta.', {
        status: 401,
      })
    }
    const token = await auth.use('api').createToken(user)
    return response.ok({
      message: 'Login realizado com sucesso',
      user: dadosDoUtilizador(user),
      token: token.value!.release(),
    })
  }

  /** Revoga o token utilizado na sessão actual. */
  async logout({ auth, response }: HttpContext) {
    await auth.use('api').invalidateToken()
    return response.ok({ message: 'Sessão terminada com sucesso' })
  }

  /** Mostra os dados da conta autenticada. */
  async me({ auth }: HttpContext) {
    return dadosDoUtilizador(auth.getUserOrFail())
  }
}
