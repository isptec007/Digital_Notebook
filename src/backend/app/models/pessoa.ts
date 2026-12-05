import { BaseModel, column, hasMany, hasOne } from '@adonisjs/lucid/orm'
import type { HasMany, HasOne } from '@adonisjs/lucid/types/relations'
import Aluno from '#models/aluno'
import Funcionario from '#models/funcionario'
import Participacao from '#models/participacao'
import Testemunho from '#models/testemunho'
import { DateTime } from 'luxon'

export default class Pessoa extends BaseModel {
  static table = 'pessoas'
  static primaryKey = 'idPessoa'

  @column({ isPrimary: true })
  declare idPessoa: number

  @column()
  declare nome: string

  @column.date()
  declare dataNascimento: DateTime

  @column()
  declare genero: string

  @column()
  declare telefone: string | null

  @column()
  declare email: string | null

  @column()
  declare papel: string

  @hasOne(() => Aluno, { foreignKey: 'idPessoa' })
  declare aluno: HasOne<typeof Aluno>

  @hasOne(() => Funcionario, { foreignKey: 'idPessoa' })
  declare funcionario: HasOne<typeof Funcionario>

  @hasMany(() => Participacao, { foreignKey: 'idPessoa' })
  declare participacoes: HasMany<typeof Participacao>

  @hasMany(() => Testemunho, { foreignKey: 'idPessoa' })
  declare testemunhos: HasMany<typeof Testemunho>
}
