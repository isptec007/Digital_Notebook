import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'funcionarios'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.integer('id_pessoa').primary()
      table.foreign('id_pessoa').references('id_pessoa').inTable('pessoas').onDelete('CASCADE')

      table.string('cargo').notNullable()
      table.string('departamento').notNullable()
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
