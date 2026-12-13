import {
  BaseModel,
  SnakeCaseNamingStrategy,
  belongsTo,
  column,
  computed,
  hasMany,
} from '@adonisjs/lucid/orm'
import type { BelongsTo, HasMany } from '@adonisjs/lucid/types/relations'
import { DateTime } from 'luxon'
import OcorrenciaAluno from '#models/ocorrencia_aluno'
import User from '#models/user'

export default class Ocorrencia extends BaseModel {
  static table = 'ocorrencias'
  static namingStrategy = new SnakeCaseNamingStrategy()

  @column({ isPrimary: true })
  declare id: number

  @column()
  declare titulo: string

  @column.dateTime()
  declare ocorridaEm: DateTime

  @column()
  declare local: string

  @column()
  declare descricao: string

  @column()
  declare criadaPorId: number

  @column.dateTime({ autoCreate: true })
  declare criadaEm: DateTime

  @belongsTo(() => User, { foreignKey: 'criadaPorId' })
  declare autor: BelongsTo<typeof User>

  @hasMany(() => OcorrenciaAluno)
  declare envolvidos: HasMany<typeof OcorrenciaAluno>

  /** Acrescenta os indicadores das listas sem carregar fichas individuais. */
  static queryComContagens() {
    return this.query()
      .withCount('envolvidos', (query) => query.as('total_envolvidos'))
      .withCount('envolvidos', (query) => query.has('medidas').as('envolvidos_com_medidas'))
  }

  /** Serializa o número de alunos envolvidos quando foi calculado na consulta. */
  @computed({ serializeAs: 'total_envolvidos' })
  get totalEnvolvidos() {
    if (this.$extras.total_envolvidos !== undefined) return Number(this.$extras.total_envolvidos)
  }

  /** Indica se existe pelo menos uma medida na ocorrência. */
  @computed({ serializeAs: 'tem_medidas' })
  get temMedidas() {
    if (this.$extras.envolvidos_com_medidas !== undefined) {
      return Number(this.$extras.envolvidos_com_medidas) > 0
    }
  }
}
