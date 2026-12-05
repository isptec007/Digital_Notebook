import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'participacoes'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.integer('id_ocorrencia').notNullable()
      table.foreign('id_ocorrencia').references('id_ocorrencia').inTable('ocorrencias')
      table.integer('id_pessoa').notNullable()
      table.foreign('id_pessoa').references('id_pessoa').inTable('pessoas')
      table.string('papel_na_ocorrencia').notNullable()
      table.primary(['id_ocorrencia', 'id_pessoa'])
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
