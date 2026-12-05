import { BaseModel, column } from '@adonisjs/lucid/orm'

export default class TurmaTurno extends BaseModel {
  static table = 'turma_turnos'

  @column({ isPrimary: true })
  declare idTurma: number

  @column({ isPrimary: true })
  declare idTurno: number
}
