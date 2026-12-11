import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  /** Cria as contas e os perfis de acesso do MVP. */
  async up() {
    this.schema.createTable('users', (table) => {
      table.increments('id')
      table.string('full_name').nullable()
      table.string('username').nullable().unique()
      table.string('email', 254).notNullable().unique()
      table.string('password').notNullable()
      table.enum('user_type', ['ADMIN', 'COORDENADOR']).notNullable()
      table.enum('status', ['ACTIVE', 'INACTIVE', 'SUSPENDED']).notNullable().defaultTo('ACTIVE')
      table.timestamp('created_at', { useTz: true }).notNullable()
      table.timestamp('updated_at', { useTz: true }).nullable()
    })
  }

  /** Reverte a criação da tabela users. */
  async down() {
    this.schema.dropTable('users')
  }
}
