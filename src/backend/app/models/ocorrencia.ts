import { BaseModel, SnakeCaseNamingStrategy, belongsTo, column, hasMany } from '@adonisjs/lucid/orm'
import type { BelongsTo, HasMany } from '@adonisjs/lucid/types/relations'
import { DateTime } from 'luxon'
import OcorrenciaAluno from '#models/ocorrencia_aluno'
import User from '#models/user'

export default class Ocorrencia extends BaseModel {
  static table = 'ocorrencias'
  static namingStrategy = new SnakeCaseNamingStrategy()

  @column({ isPrimary: true })
  declare id: number

  @column()
  declare titulo: string

  @column.dateTime()
  declare ocorridaEm: DateTime

  @column()
  declare local: string

  @column()
  declare descricao: string

  @column()
  declare criadaPorId: number

  @column.dateTime({ autoCreate: true })
  declare criadaEm: DateTime

  @belongsTo(() => User, { foreignKey: 'criadaPorId' })
  declare autor: BelongsTo<typeof User>

  @hasMany(() => OcorrenciaAluno)
  declare envolvidos: HasMany<typeof OcorrenciaAluno>
}
