import { Exception } from '@adonisjs/core/exceptions'
import type { HttpContext } from '@adonisjs/core/http'
import type { NextFn } from '@adonisjs/core/types/http'

export default class CoordinatorMiddleware {
  async handle(ctx: HttpContext, next: NextFn) {
    const user = ctx.auth.getUserOrFail()
    if (user.userType !== 'COORDENADOR') {
      throw new Exception('Apenas coordenadores podem executar esta operação.', {
        status: 403,
      })
    }

    return next()
  }
}
