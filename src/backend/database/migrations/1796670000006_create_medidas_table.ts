import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  /** Cria as medidas ligadas aos alunos envolvidos. */
  async up() {
    this.schema.createTable('medidas', (table) => {
      table
        .integer('ocorrencia_aluno_id')
        .notNullable()
        .references('ocorrencia_aluno.id')
        .onDelete('RESTRICT')
      table.increments('id')
      table.text('descricao').notNullable()
      table.date('data_decisao').notNullable()
      table.index(['ocorrencia_aluno_id'])
    })
  }

  /** Reverte a criação da tabela medidas. */
  async down() {
    this.schema.dropTable('medidas')
  }
}
