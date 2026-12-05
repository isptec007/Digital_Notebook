import { BaseModel, column, hasMany } from '@adonisjs/lucid/orm'
import type { HasMany } from '@adonisjs/lucid/types/relations'
import Turma from '#models/turma'

export default class Curso extends BaseModel {
  static table = 'cursos'
  static primaryKey = 'idCurso'

  @column({ isPrimary: true })
  declare idCurso: number

  @column()
  declare nome: string

  @column()
  declare duracaoAnos: number

  @column()
  declare area: string

  @hasMany(() => Turma, { foreignKey: 'idCurso' })
  declare turmas: HasMany<typeof Turma>
}
