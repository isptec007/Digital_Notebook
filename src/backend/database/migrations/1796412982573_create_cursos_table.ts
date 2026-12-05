import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'cursos'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id_curso').notNullable()
      table.string('nome').notNullable()
      table.integer('duracao_anos').notNullable()
      table.string('area').notNullable()
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
