import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  /** Cria o cadastro de alunos com a turma actual. */
  async up() {
    this.schema.createTable('alunos', (table) => {
      table.increments('id')
      table.string('nome').notNullable()
      table.string('numero_processo').notNullable().unique()
      table.integer('turma_id').notNullable().references('turmas.id').onDelete('RESTRICT')
      table.index(['turma_id'])
    })
  }

  /** Reverte a criação da tabela alunos. */
  async down() {
    this.schema.dropTable('alunos')
  }
}
