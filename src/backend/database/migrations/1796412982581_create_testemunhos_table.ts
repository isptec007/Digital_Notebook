import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'testemunhos'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id_testemunho').notNullable()
      table.integer('id_ocorrencia').notNullable()
      table.foreign('id_ocorrencia').references('id_ocorrencia').inTable('ocorrencias')
      table.integer('id_pessoa').notNullable()
      table.foreign('id_pessoa').references('id_pessoa').inTable('pessoas')
      table.date('data').notNullable()
      table.text('texto').notNullable()
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
