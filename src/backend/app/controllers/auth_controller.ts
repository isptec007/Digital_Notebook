import type { HttpContext } from '@adonisjs/core/http'
import { Exception } from '@adonisjs/core/exceptions'
import { safeEqual } from '@adonisjs/core/helpers'
import User from '#models/user'
import env from '#start/env'
import { loginValidator, signupValidator } from '#validators/mvp'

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
  /** Cria uma conta de coordenador após confirmar o convite da instituição. */
  async signup({ request, response }: HttpContext) {
    const {
      nome,
      email: emailInformado,
      password,
      codigo_convite: convite,
    } = await request.validateUsing(signupValidator)
    const codigo = env.get('COORDINATOR_SIGNUP_CODE')?.release()
    if (!codigo || codigo.length < 24) {
      return response.forbidden({ message: 'O registo de coordenadores está indisponível.' })
    }

    if (!safeEqual(codigo, convite)) {
      return response.forbidden({
        message: 'Código de convite inválido. Confirma-o com a instituição.',
      })
    }

    const email = emailInformado.toLowerCase()
    const existente = await User.query().whereRaw('lower(email) = ?', [email]).first()
    if (existente) {
      return response.conflict({ message: 'Este e-mail já está associado a uma conta.' })
    }

    const user = await User.create({
      fullName: nome,
      email,
      password,
      userType: 'COORDENADOR',
      status: 'ACTIVE',
    })
    return response.created({ user: dadosDoUtilizador(user) })
  }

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
