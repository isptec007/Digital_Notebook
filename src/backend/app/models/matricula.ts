import { BaseModel, belongsTo, column } from '@adonisjs/lucid/orm'
import type { BelongsTo } from '@adonisjs/lucid/types/relations'
import { DateTime } from 'luxon'
import Aluno from '#models/aluno'
import Coordenador from '#models/coordenador'
import Turma from '#models/turma'

export default class Matricula extends BaseModel {
  static table = 'matriculas'
  static primaryKey = 'idMatricula'

  @column({ isPrimary: true })
  declare idMatricula: number

  @column.date()
  declare dataMatricula: DateTime

  @column()
  declare anoLectivo: string

  @column()
  declare estado: string

  @column()
  declare idAluno: number

  @column()
  declare idTurma: number

  @column()
  declare idCoordenador: number

  @belongsTo(() => Aluno, { foreignKey: 'idAluno' })
  declare aluno: BelongsTo<typeof Aluno>

  @belongsTo(() => Turma, { foreignKey: 'idTurma' })
  declare turma: BelongsTo<typeof Turma>

  @belongsTo(() => Coordenador, { foreignKey: 'idCoordenador' })
  declare coordenador: BelongsTo<typeof Coordenador>
}
