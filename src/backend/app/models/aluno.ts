import { BaseModel, SnakeCaseNamingStrategy, belongsTo, column, hasMany } from '@adonisjs/lucid/orm'
import type { BelongsTo, HasMany } from '@adonisjs/lucid/types/relations'
import OcorrenciaAluno from '#models/ocorrencia_aluno'
import Turma from '#models/turma'

export default class Aluno extends BaseModel {
  static table = 'alunos'
  static namingStrategy = new SnakeCaseNamingStrategy()

  @column({ isPrimary: true })
  declare id: number

  @column()
  declare nome: string

  @column()
  declare numeroProcesso: string

  @column()
  declare turmaId: number

  @belongsTo(() => Turma)
  declare turma: BelongsTo<typeof Turma>

  @hasMany(() => OcorrenciaAluno)
  declare envolvimentos: HasMany<typeof OcorrenciaAluno>
}
