import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'alunos'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.integer('id_pessoa').primary()
      table.foreign('id_pessoa').references('id_pessoa').inTable('pessoas').onDelete('CASCADE')

      table.string('numero_processo').notNullable().unique()
      table.integer('id_encarregado').notNullable()
      table.foreign('id_encarregado').references('id_encarregado').inTable('encarregados')
      table.integer('id_coordenador').notNullable()
      table.foreign('id_coordenador').references('id_usuario').inTable('coordenadors')
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
