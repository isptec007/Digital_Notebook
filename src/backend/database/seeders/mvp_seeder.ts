import { BaseSeeder } from '@adonisjs/lucid/seeders'
import User from '#models/user'

export default class extends BaseSeeder {
  static environment = ['development', 'test']

  /** Cria contas fictícias para o desenvolvimento, preservando contas já existentes. */
  async run() {
    await User.firstOrCreate(
      { email: 'admin@example.test' },
      {
        fullName: 'Administrador de teste',
        password: 'demo-notebook-2026',
        userType: 'ADMIN',
        status: 'ACTIVE',
      },
      { client: this.client }
    )
    await User.firstOrCreate(
      { email: 'coordenador@example.test' },
      {
        fullName: 'Coordenador de teste',
        password: 'demo-notebook-2026',
        userType: 'COORDENADOR',
        status: 'ACTIVE',
      },
      { client: this.client }
    )
  }
}
