import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'turmas'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id_turma').notNullable()
      table.string('nome').notNullable()
      table.string('ano_lectivo').notNullable()
      table.string('sala').notNullable()
      table.integer('id_curso').notNullable()
      table.foreign('id_curso').references('id_curso').inTable('cursos')
      table.integer('id_coordenador').notNullable()
      table.foreign('id_coordenador').references('id_usuario').inTable('coordenadors')
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
