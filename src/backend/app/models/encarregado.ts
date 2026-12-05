import { BaseModel, column, hasMany } from '@adonisjs/lucid/orm'
import type { HasMany } from '@adonisjs/lucid/types/relations'
import Aluno from '#models/aluno'

export default class Encarregado extends BaseModel {
  static table = 'encarregados'
  static primaryKey = 'idEncarregado'

  @column({ isPrimary: true })
  declare idEncarregado: number

  @column()
  declare nome: string

  @column()
  declare parentesco: string

  @column()
  declare telefone: string | null

  @column()
  declare email: string | null

  @column()
  declare morada: string | null

  @column()
  declare profissao: string | null

  @hasMany(() => Aluno, { foreignKey: 'idEncarregado' })
  declare alunos: HasMany<typeof Aluno>
}
