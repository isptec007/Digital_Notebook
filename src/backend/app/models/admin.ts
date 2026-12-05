import { BaseModel, belongsTo, column } from '@adonisjs/lucid/orm'
import type { BelongsTo } from '@adonisjs/lucid/types/relations'
import User from '#models/user'

export default class Admin extends BaseModel {
  static table = 'admins'
  static primaryKey = 'idUsuario'

  @column({ isPrimary: true })
  declare idUsuario: number

  @column()
  declare nivelAcesso: string

  @belongsTo(() => User, { foreignKey: 'idUsuario' })
  declare usuario: BelongsTo<typeof User>
}
