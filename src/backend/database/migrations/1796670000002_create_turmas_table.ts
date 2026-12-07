import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  /** Cria o cadastro de turmas. */
  async up() {
    this.schema.createTable('turmas', (table) => {
      table.increments('id')
      table.string('codigo', 40).notNullable().unique()
      table.string('nome').notNullable()
      table.string('ano_lectivo').notNullable()
    })
  }

  /** Reverte a criação da tabela turmas. */
  async down() {
    this.schema.dropTable('turmas')
  }
}
