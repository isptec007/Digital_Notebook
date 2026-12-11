import { BaseModel, SnakeCaseNamingStrategy, column, hasMany } from '@adonisjs/lucid/orm'
import type { HasMany } from '@adonisjs/lucid/types/relations'
import Aluno from '#models/aluno'

export default class Turma extends BaseModel {
  static table = 'turmas'
  static namingStrategy = new SnakeCaseNamingStrategy()

  @column({ isPrimary: true })
  declare id: number

  @column()
  declare codigo: string

  @column()
  declare nome: string

  @column()
  declare anoLectivo: string

  @hasMany(() => Aluno)
  declare alunos: HasMany<typeof Aluno>
}
