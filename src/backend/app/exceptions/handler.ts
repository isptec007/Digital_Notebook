import app from '@adonisjs/core/services/app'
import { type HttpContext, ExceptionHandler } from '@adonisjs/core/http'

export default class HttpExceptionHandler extends ExceptionHandler {
  protected debug = !app.inProduction
  protected ignoreCodes = ['23505', '23503', '23514', '22003']

  /** Converte erros esperados de integridade em respostas úteis para o cliente. */
  async handle(error: unknown, ctx: HttpContext) {
    if (typeof error === 'object' && error !== null && 'code' in error) {
      if (error.code === '23505') {
        return ctx.response.conflict({ message: 'Já existe um registo com este identificador.' })
      }
      if (error.code === '23503') {
        return ctx.response.conflict({
          message: 'A referência é inválida ou o registo está associado a outros dados.',
        })
      }
      if (error.code === '23514' || error.code === '22003') {
        return ctx.response.unprocessableEntity({
          message: 'Os dados violam uma regra de integridade.',
        })
      }
    }
    return super.handle(error, ctx)
  }
}
