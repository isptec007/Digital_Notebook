import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'pessoas'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id_pessoa').notNullable()
      table.string('nome').notNullable()
      table.date('data_nascimento').notNullable()
      table.string('genero').notNullable()
      table.string('telefone').nullable()
      table.string('email').nullable()
      table.string('papel').notNullable()
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
