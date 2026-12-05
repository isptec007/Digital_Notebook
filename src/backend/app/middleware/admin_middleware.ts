import { Exception } from '@adonisjs/core/exceptions'
import type { HttpContext } from '@adonisjs/core/http'
import type { NextFn } from '@adonisjs/core/types/http'

export default class AdminMiddleware {
  async handle(ctx: HttpContext, next: NextFn) {
    const user = ctx.auth.getUserOrFail()
    if (user.userType !== 'ADMIN') {
      throw new Exception('Apenas administradores podem executar esta operação.', {
        status: 403,
      })
    }

    return next()
  }
}
