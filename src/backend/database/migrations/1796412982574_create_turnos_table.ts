import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'turnos'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id_turno').notNullable()
      table.string('designacao').notNullable()
      table.time('hora_inicio').notNullable()
      table.time('hora_fim').notNullable()
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
