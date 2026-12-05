import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'coordenadors'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.integer('id_usuario').primary()
      table.foreign('id_usuario').references('id').inTable('users').onDelete('CASCADE')

      table.string('area_coordenacao').notNullable()
      table.timestamp('created_at')
      table.timestamp('updated_at')
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
