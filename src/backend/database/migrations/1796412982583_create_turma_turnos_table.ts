import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'turma_turnos'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.integer('id_turma').notNullable()
      table.foreign('id_turma').references('id_turma').inTable('turmas')
      table.integer('id_turno').notNullable()
      table.foreign('id_turno').references('id_turno').inTable('turnos')
      table.primary(['id_turma', 'id_turno'])
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
