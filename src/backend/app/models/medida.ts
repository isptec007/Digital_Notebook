import { BaseModel, SnakeCaseNamingStrategy, belongsTo, column } from '@adonisjs/lucid/orm'
import type { BelongsTo } from '@adonisjs/lucid/types/relations'
import { DateTime } from 'luxon'
import OcorrenciaAluno from '#models/ocorrencia_aluno'

export default class Medida extends BaseModel {
  static table = 'medidas'
  static namingStrategy = new SnakeCaseNamingStrategy()

  @column({ isPrimary: true })
  declare id: number

  @column()
  declare ocorrenciaAlunoId: number

  @column.date()
  declare dataDecisao: DateTime

  @column()
  declare descricao: string

  @belongsTo(() => OcorrenciaAluno)
  declare envolvimento: BelongsTo<typeof OcorrenciaAluno>
}
