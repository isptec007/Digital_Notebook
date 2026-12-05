import { BaseModel, belongsTo, column } from '@adonisjs/lucid/orm'
import type { BelongsTo } from '@adonisjs/lucid/types/relations'
import Pessoa from '#models/pessoa'

export default class Funcionario extends BaseModel {
  static table = 'funcionarios'
  static primaryKey = 'idPessoa'

  @column({ isPrimary: true })
  declare idPessoa: number

  @column()
  declare cargo: string

  @column()
  declare departamento: string

  @belongsTo(() => Pessoa, { foreignKey: 'idPessoa' })
  declare pessoa: BelongsTo<typeof Pessoa>
}
