import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  /** Cria o registo de ocorrências e da respectiva autoria. */
  async up() {
    this.schema.createTable('ocorrencias', (table) => {
      table.increments('id')
      table.string('titulo').notNullable()
      table.timestamp('ocorrida_em', { useTz: true }).notNullable()
      table.string('local').notNullable()
      table.text('descricao').notNullable()
      table.integer('criada_por_id').notNullable().references('users.id').onDelete('RESTRICT')
      table.timestamp('criada_em', { useTz: true }).notNullable().defaultTo(this.now())
      table.index(['ocorrida_em'])
    })
  }

  /** Reverte a criação da tabela ocorrencias. */
  async down() {
    this.schema.dropTable('ocorrencias')
  }
}
