import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  async up() {
    await this.schema.raw(
      'ALTER TABLE users DROP CONSTRAINT IF EXISTS users_user_type_check'
    )
    await this.schema.raw(
      "ALTER TABLE users ADD CONSTRAINT users_user_type_check CHECK (user_type IN ('ADMIN', 'COORDENADOR', 'USER'))"
    )
    await this.schema.raw(`
      UPDATE users
      SET user_type = 'COORDENADOR'
      WHERE user_type = 'USER'
        AND id IN (SELECT id_usuario FROM coordenadors)
    `)
  }

  async down() {
    await this.schema.raw(`
      DO $$
      BEGIN
        IF EXISTS (SELECT 1 FROM users WHERE user_type = 'COORDENADOR') THEN
          RAISE EXCEPTION 'Cannot remove COORDENADOR while users still have that role';
        END IF;
      END;
      $$
    `)
    await this.schema.raw(
      'ALTER TABLE users DROP CONSTRAINT IF EXISTS users_user_type_check'
    )
    await this.schema.raw(
      "ALTER TABLE users ADD CONSTRAINT users_user_type_check CHECK (user_type IN ('ADMIN', 'USER'))"
    )
  }
}
