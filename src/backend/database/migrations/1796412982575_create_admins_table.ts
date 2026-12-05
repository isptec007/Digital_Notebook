import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'admins'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.integer('id_usuario').primary()
      table.foreign('id_usuario').references('id').inTable('users').onDelete('CASCADE')

      table.string('nivel_acesso').notNullable()
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
