import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  /** Associa alunos envolvidos às ocorrências e regista a turma histórica. */
  async up() {
    this.schema.createTable('ocorrencia_aluno', (table) => {
      table.increments('id')
      table.integer('ocorrencia_id').notNullable().references('ocorrencias.id').onDelete('RESTRICT')
      table.integer('aluno_id').notNullable().references('alunos.id').onDelete('RESTRICT')
      table
        .integer('turma_id_na_ocorrencia')
        .notNullable()
        .references('turmas.id')
        .onDelete('RESTRICT')
      table.unique(['ocorrencia_id', 'aluno_id'])
      table.index(['aluno_id'])
      table.index(['turma_id_na_ocorrencia'])
    })
  }

  /** Reverte a criação da tabela ocorrencia_aluno. */
  async down() {
    this.schema.dropTable('ocorrencia_aluno')
  }
}
