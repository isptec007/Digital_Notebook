import { BaseModel, belongsTo, column } from '@adonisjs/lucid/orm'
import type { BelongsTo } from '@adonisjs/lucid/types/relations'
import Ocorrencia from '#models/ocorrencia'
import Pessoa from '#models/pessoa'

export default class Participacao extends BaseModel {
  static table = 'participacoes'
  static primaryKey = 'idOcorrencia'

  @column({ isPrimary: true })
  declare idOcorrencia: number

  @column({ isPrimary: true })
  declare idPessoa: number

  @column()
  declare papelNaOcorrencia: string

  @belongsTo(() => Ocorrencia, { foreignKey: 'idOcorrencia' })
  declare ocorrencia: BelongsTo<typeof Ocorrencia>

  @belongsTo(() => Pessoa, { foreignKey: 'idPessoa' })
  declare pessoa: BelongsTo<typeof Pessoa>
}
