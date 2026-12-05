import { BaseModel, belongsTo, column, hasMany } from '@adonisjs/lucid/orm'
import type { BelongsTo, HasMany } from '@adonisjs/lucid/types/relations'
import Coordenador from '#models/coordenador'
import Encarregado from '#models/encarregado'
import Matricula from '#models/matricula'
import Participacao from '#models/participacao'
import Pessoa from '#models/pessoa'

export default class Aluno extends BaseModel {
  static table = 'alunos'
  static primaryKey = 'idPessoa'

  @column({ isPrimary: true })
  declare idPessoa: number

  @column()
  declare numeroProcesso: string

  @column()
  declare idEncarregado: number

  @column()
  declare idCoordenador: number

  @belongsTo(() => Pessoa, { foreignKey: 'idPessoa' })
  declare pessoa: BelongsTo<typeof Pessoa>

  @belongsTo(() => Encarregado, { foreignKey: 'idEncarregado' })
  declare encarregado: BelongsTo<typeof Encarregado>

  @belongsTo(() => Coordenador, { foreignKey: 'idCoordenador' })
  declare coordenador: BelongsTo<typeof Coordenador>

  @hasMany(() => Matricula, { foreignKey: 'idAluno' })
  declare matriculas: HasMany<typeof Matricula>

  @hasMany(() => Participacao, { foreignKey: 'idPessoa' })
  declare participacoes: HasMany<typeof Participacao>
}
