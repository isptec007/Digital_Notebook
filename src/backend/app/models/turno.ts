import { BaseModel, column, manyToMany } from '@adonisjs/lucid/orm'
import type { ManyToMany } from '@adonisjs/lucid/types/relations'
import Turma from '#models/turma'

export default class Turno extends BaseModel {
  static table = 'turnos'
  static primaryKey = 'idTurno'

  @column({ isPrimary: true })
  declare idTurno: number

  @column()
  declare designacao: string

  @column()
  declare horaInicio: string

  @column()
  declare horaFim: string

  @manyToMany(() => Turma, {
    pivotTable: 'turma_turnos',
    pivotForeignKey: 'idTurno',
    pivotRelatedForeignKey: 'idTurma',
  })
  declare turmas: ManyToMany<typeof Turma>
}
