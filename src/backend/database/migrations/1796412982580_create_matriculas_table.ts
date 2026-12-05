import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'matriculas'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id_matricula').notNullable()
      table.date('data_matricula').notNullable()
      table.string('ano_lectivo').notNullable()
      table.string('estado').notNullable()
      table.integer('id_aluno').notNullable()
      table.foreign('id_aluno').references('id_pessoa').inTable('alunos')
      table.integer('id_turma').notNullable()
      table.foreign('id_turma').references('id_turma').inTable('turmas')
      table.integer('id_coordenador').notNullable()
      table.foreign('id_coordenador').references('id_usuario').inTable('coordenadors')
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
