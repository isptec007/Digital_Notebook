import { BaseModel, belongsTo, column, hasMany } from '@adonisjs/lucid/orm'
import type { BelongsTo, HasMany } from '@adonisjs/lucid/types/relations'
import { DateTime } from 'luxon'
import Aluno from '#models/aluno'
import Matricula from '#models/matricula'
import Ocorrencia from '#models/ocorrencia'
import Turma from '#models/turma'
import User from '#models/user'

export default class Coordenador extends BaseModel {
  static table = 'coordenadors'
  static primaryKey = 'idUsuario'

  @column({ isPrimary: true })
  declare idUsuario: number

  @column()
  declare areaCoordenacao: string

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime | null

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime | null

  @belongsTo(() => User, {
    foreignKey: 'idUsuario',
  })
  declare utilizador: BelongsTo<typeof User>

  @hasMany(() => Aluno, { foreignKey: 'idCoordenador' })
  declare alunos: HasMany<typeof Aluno>

  @hasMany(() => Matricula, { foreignKey: 'idCoordenador' })
  declare matriculas: HasMany<typeof Matricula>

  @hasMany(() => Ocorrencia, { foreignKey: 'idCoordenador' })
  declare ocorrencias: HasMany<typeof Ocorrencia>

  @hasMany(() => Turma, { foreignKey: 'idCoordenador' })
  declare turmas: HasMany<typeof Turma>
}
