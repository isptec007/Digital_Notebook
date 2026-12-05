import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'encarregados'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id_encarregado').notNullable()
      table.string('nome').notNullable()
      table.string('parentesco').notNullable()
      table.string('telefone').nullable()
      table.string('email').nullable()
      table.string('morada').nullable()
      table.string('profissao').nullable()
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
