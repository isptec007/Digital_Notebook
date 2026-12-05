import { BaseModel, belongsTo, column, hasMany, manyToMany } from '@adonisjs/lucid/orm'
import type { BelongsTo, HasMany, ManyToMany } from '@adonisjs/lucid/types/relations'
import Coordenador from '#models/coordenador'
import Curso from '#models/curso'
import Matricula from '#models/matricula'
import Turno from '#models/turno'

export default class Turma extends BaseModel {
  static table = 'turmas'
  static primaryKey = 'idTurma'

  @column({ isPrimary: true })
  declare idTurma: number

  @column()
  declare nome: string

  @column()
  declare anoLectivo: string

  @column()
  declare sala: string

  @column()
  declare idCurso: number

  @column()
  declare idCoordenador: number

  @belongsTo(() => Curso, { foreignKey: 'idCurso' })
  declare curso: BelongsTo<typeof Curso>

  @belongsTo(() => Coordenador, { foreignKey: 'idCoordenador' })
  declare coordenador: BelongsTo<typeof Coordenador>

  @hasMany(() => Matricula, { foreignKey: 'idTurma' })
  declare matriculas: HasMany<typeof Matricula>

  @manyToMany(() => Turno, {
    pivotTable: 'turma_turnos',
    pivotForeignKey: 'idTurma',
    pivotRelatedForeignKey: 'idTurno',
  })
  declare turnos: ManyToMany<typeof Turno>
}
