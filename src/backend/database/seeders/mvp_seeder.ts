import { BaseSeeder } from '@adonisjs/lucid/seeders'
import User from '#models/user'
import Turma from '#models/turma'
import Aluno from '#models/aluno'

export default class extends BaseSeeder {
  static environment = ['development', 'test']

  /** Cria dados fictícios e repõe a senha das contas de teste através do modelo User. */
  async run() {
    const password = 'demo-notebook-2026'

    // Administrador de teste
    await User.updateOrCreate(
      { email: 'admin@example.test' },
      {
        fullName: 'Administrador de teste',
        password,
        userType: 'ADMIN',
        status: 'ACTIVE',
      },
      { client: this.client }
    )

    // Coordenadores fictícios
    const coordenadores = [
      { nome: 'António Manuel Joaquim', email: 'antonio.joaquim@example.test' },
      { nome: 'Maria Isabel Domingos', email: 'maria.domingos@example.test' },
      { nome: 'Carlos Eduardo Sebastião', email: 'carlos.sebastiao@example.test' },
      { nome: 'Ana Paula Francisco', email: 'ana.francisco@example.test' },
    ]

    for (const coordenador of coordenadores) {
      await User.updateOrCreate(
        { email: coordenador.email },
        {
          fullName: coordenador.nome,
          password,
          userType: 'COORDENADOR',
          status: 'ACTIVE',
        },
        { client: this.client }
      )
    }

    // Turmas fictícias
    const turmas = [
      { codigo: 'TUR-10A', nome: '10.ª A' },
      { codigo: 'TUR-10B', nome: '10.ª B' },
      { codigo: 'TUR-11A', nome: '11.ª A' },
      { codigo: 'TUR-11B', nome: '11.ª B' },
    ]

    const turmasCriadas = new Map<string, number>()

    for (const turma of turmas) {
      const registo = await Turma.firstOrCreate(
        { codigo: turma.codigo },
        {
          nome: turma.nome,
          anoLectivo: '2026',
        },
        { client: this.client }
      )

      turmasCriadas.set(turma.codigo, registo.id)
    }

    // Alunos fictícios
    const alunos = [
      ['Mateus António Manuel', 'ALU-2026-001', 'TUR-10A'],
      ['Carla Domingos Pedro', 'ALU-2026-002', 'TUR-10A'],
      ['José Miguel Francisco', 'ALU-2026-003', 'TUR-10A'],
      ['Ana Paula Sebastião', 'ALU-2026-004', 'TUR-10A'],
      ['Daniel André Joaquim', 'ALU-2026-005', 'TUR-10A'],

      ['Isabel Maria António', 'ALU-2026-006', 'TUR-10B'],
      ['Pedro Luís Manuel', 'ALU-2026-007', 'TUR-10B'],
      ['Sofia Helena Domingos', 'ALU-2026-008', 'TUR-10B'],
      ['Carlos Eduardo Pedro', 'ALU-2026-009', 'TUR-10B'],
      ['Marta Isabel Francisco', 'ALU-2026-010', 'TUR-10B'],

      ['António Paulo Bernardo', 'ALU-2026-011', 'TUR-11A'],
      ['Beatriz Manuel António', 'ALU-2026-012', 'TUR-11A'],
      ['Fernando José Domingos', 'ALU-2026-013', 'TUR-11A'],
      ['Júlia Teresa Joaquim', 'ALU-2026-014', 'TUR-11A'],
      ['Ricardo Manuel Pedro', 'ALU-2026-015', 'TUR-11A'],

      ['Patrícia André Sebastião', 'ALU-2026-016', 'TUR-11B'],
      ['Nelson Miguel Francisco', 'ALU-2026-017', 'TUR-11B'],
      ['Daniela Sofia Manuel', 'ALU-2026-018', 'TUR-11B'],
      ['Bruno António Joaquim', 'ALU-2026-019', 'TUR-11B'],
      ['Cristina Paula Domingos', 'ALU-2026-020', 'TUR-11B'],
    ]

    for (const [nome, numeroProcesso, codigoTurma] of alunos) {
      const turmaId = turmasCriadas.get(codigoTurma)

      if (!turmaId) {
        throw new Error(`Turma não encontrada: ${codigoTurma}`)
      }

      await Aluno.firstOrCreate(
        { numeroProcesso },
        {
          nome,
          turmaId,
        },
        { client: this.client }
      )
    }
  }
}
