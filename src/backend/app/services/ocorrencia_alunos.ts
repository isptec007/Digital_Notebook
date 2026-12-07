import { Exception } from '@adonisjs/core/exceptions'
import type { TransactionClientContract } from '@adonisjs/lucid/types/database'
import Aluno from '#models/aluno'
import OcorrenciaAluno from '#models/ocorrencia_aluno'

type AlunoEnvolvido = { aluno_id: number; turma_id_na_ocorrencia?: number }

/** Sincroniza os envolvidos na transacção da ocorrência, preservando a turma histórica. */
export async function sincronizarEnvolvidos(
  ocorrenciaId: number,
  alunos: AlunoEnvolvido[],
  trx: TransactionClientContract
) {
  const anteriores = await OcorrenciaAluno.query({ client: trx }).where(
    'ocorrencia_id',
    ocorrenciaId
  )
  const porAluno = new Map(anteriores.map((registo) => [registo.alunoId, registo]))
  const pedidos = new Set(alunos.map((aluno) => aluno.aluno_id))
  const removidos = anteriores.filter((registo) => !pedidos.has(registo.alunoId))

  if (removidos.length) {
    // A FK de medidas rejeita a remoção quando existe uma decisão disciplinar.
    await OcorrenciaAluno.query({ client: trx })
      .whereIn(
        'id',
        removidos.map((registo) => registo.id)
      )
      .delete()
  }

  const novos = alunos.filter((aluno) => !porAluno.has(aluno.aluno_id))
  const fichas = await Aluno.query({ client: trx }).whereIn(
    'id',
    novos.map((aluno) => aluno.aluno_id)
  )
  const turmas = new Map(fichas.map((ficha) => [ficha.id, ficha.turmaId]))
  const novosRegistos = novos.map(({ aluno_id, turma_id_na_ocorrencia }) => {
    const turmaActual = turmas.get(aluno_id)
    if (turmaActual === undefined) {
      throw new Exception('Um dos alunos indicados não existe.', { status: 422 })
    }
    return {
      ocorrenciaId,
      alunoId: aluno_id,
      turmaIdNaOcorrencia: turma_id_na_ocorrencia ?? turmaActual,
    }
  })

  if (novosRegistos.length) await OcorrenciaAluno.createMany(novosRegistos, { client: trx })

  for (const { aluno_id: alunoId, turma_id_na_ocorrencia: turmaId } of alunos) {
    const anterior = porAluno.get(alunoId)
    if (anterior && turmaId !== undefined) {
      await anterior.merge({ turmaIdNaOcorrencia: turmaId }).save()
    }
  }
}
