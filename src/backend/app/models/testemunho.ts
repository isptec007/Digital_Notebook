import { BaseModel, belongsTo, column } from '@adonisjs/lucid/orm'
import type { BelongsTo } from '@adonisjs/lucid/types/relations'
import { DateTime } from 'luxon'
import Ocorrencia from '#models/ocorrencia'
import Pessoa from '#models/pessoa'

export default class Testemunho extends BaseModel {
  static table = 'testemunhos'
  static primaryKey = 'idTestemunho'

  @column({ isPrimary: true })
  declare idTestemunho: number

  @column()
  declare idOcorrencia: number

  @column()
  declare idPessoa: number

  @column.date()
  declare data: DateTime

  @column()
  declare texto: string

  @belongsTo(() => Ocorrencia, { foreignKey: 'idOcorrencia' })
  declare ocorrencia: BelongsTo<typeof Ocorrencia>

  @belongsTo(() => Pessoa, { foreignKey: 'idPessoa' })
  declare pessoa: BelongsTo<typeof Pessoa>
}
