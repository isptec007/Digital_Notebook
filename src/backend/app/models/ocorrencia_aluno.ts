import { BaseModel, SnakeCaseNamingStrategy, belongsTo, column, hasMany } from '@adonisjs/lucid/orm'
import type { BelongsTo, HasMany } from '@adonisjs/lucid/types/relations'
import Aluno from '#models/aluno'
import Medida from '#models/medida'
import Ocorrencia from '#models/ocorrencia'
import Turma from '#models/turma'

export default class OcorrenciaAluno extends BaseModel {
  static table = 'ocorrencia_aluno'
  static namingStrategy = new SnakeCaseNamingStrategy()

  @column({ isPrimary: true })
  declare id: number

  @column()
  declare ocorrenciaId: number

  @column()
  declare alunoId: number

  @column()
  declare turmaIdNaOcorrencia: number

  @belongsTo(() => Ocorrencia)
  declare ocorrencia: BelongsTo<typeof Ocorrencia>

  @belongsTo(() => Aluno)
  declare aluno: BelongsTo<typeof Aluno>

  @belongsTo(() => Turma, { foreignKey: 'turmaIdNaOcorrencia' })
  declare turmaNaOcorrencia: BelongsTo<typeof Turma>

  @hasMany(() => Medida)
  declare medidas: HasMany<typeof Medida>
}
