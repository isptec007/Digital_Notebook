import { BaseModel, belongsTo, column, hasMany } from '@adonisjs/lucid/orm'
import type { BelongsTo, HasMany } from '@adonisjs/lucid/types/relations'
import { DateTime } from 'luxon'
import Coordenador from '#models/coordenador'
import Participacao from '#models/participacao'
import Testemunho from '#models/testemunho'

export default class Ocorrencia extends BaseModel {
  static table = 'ocorrencias'
  static primaryKey = 'idOcorrencia'

  @column({ isPrimary: true })
  declare idOcorrencia: number

  @column.date()
  declare data: DateTime

  @column()
  declare hora: string

  @column()
  declare local: string

  @column()
  declare tipo: string

  @column()
  declare gravidade: string

  @column()
  declare descricao: string

  @column()
  declare estado: string

  @column()
  declare idCoordenador: number

  @belongsTo(() => Coordenador, { foreignKey: 'idCoordenador' })
  declare coordenador: BelongsTo<typeof Coordenador>

  @hasMany(() => Participacao, { foreignKey: 'idOcorrencia' })
  declare participacoes: HasMany<typeof Participacao>

  @hasMany(() => Testemunho, { foreignKey: 'idOcorrencia' })
  declare testemunhos: HasMany<typeof Testemunho>
}
