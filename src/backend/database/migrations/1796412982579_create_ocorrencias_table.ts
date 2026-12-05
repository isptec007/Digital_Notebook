import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'ocorrencias'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id_ocorrencia').notNullable()
      table.date('data').notNullable()
      table.time('hora').notNullable()
      table.string('local').notNullable()
      table.string('tipo').notNullable()
      table.string('gravidade').notNullable()
      table.text('descricao').notNullable()
      table.string('estado').notNullable()
      table.integer('id_coordenador').notNullable()
      table.foreign('id_coordenador').references('id_usuario').inTable('coordenadors')
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
