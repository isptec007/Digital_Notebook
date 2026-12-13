import vine from '@vinejs/vine'

/** Valida identificadores serializados como inteiros no PostgreSQL. */
function id() {
  return vine.number().withoutDecimals().positive().max(2147483647)
}

const turma = vine.object({
  codigo: vine.string().trim().minLength(1).maxLength(40),
  nome: vine.string().trim().minLength(1).maxLength(255),
  ano_lectivo: vine.string().trim().minLength(1).maxLength(255),
})

const aluno = vine.object({
  nome: vine.string().trim().minLength(1).maxLength(255),
  numero_processo: vine.string().trim().minLength(1).maxLength(255),
  turma_id: id(),
})

const filtros = {
  pesquisa: vine.string().trim().minLength(1).maxLength(255).optional(),
  turma_id: id().optional(),
  pagina: vine.number().withoutDecimals().positive().optional(),
  por_pagina: vine.number().withoutDecimals().positive().max(100).optional(),
}

export const turmaValidator = vine.compile(turma)
export const alunoValidator = vine.compile(aluno)
export const alunoFiltrosValidator = vine.compile(
  vine.object({
    ...filtros,
    numero_processo: vine.string().trim().minLength(1).maxLength(255).optional(),
  })
)

export const ocorrenciaValidator = vine.compile(
  vine.object({
    titulo: vine.string().trim().minLength(1).maxLength(255),
    ocorrida_em: vine.string().regex(/T.*(?:Z|[+-]\d{2}:\d{2})$/i),
    local: vine.string().trim().minLength(1).maxLength(255),
    descricao: vine.string().trim().minLength(1),
    alunos: vine
      .array(
        vine.object({
          aluno_id: id(),
          turma_id_na_ocorrencia: id().optional(),
        })
      )
      .distinct('aluno_id')
      .optional(),
  })
)

export const ocorrenciaFiltrosValidator = vine.compile(
  vine.object({
    ...filtros,
    data: vine.date({ formats: ['YYYY-MM-DD'] }).optional(),
  })
)

const decisao = {
  descricao: vine.string().trim().minLength(1),
  data_decisao: vine.date({ formats: ['YYYY-MM-DD'] }),
}

export const medidaValidator = vine.compile(vine.object({ aluno_id: id(), ...decisao }))
export const edicaoMedidaValidator = vine.compile(vine.object(decisao))

export const loginValidator = vine.compile(
  vine.object({
    email: vine.string().trim().email(),
    password: vine.string().minLength(1),
  })
)

export const signupValidator = vine.compile(
  vine.object({
    nome: vine.string().trim().minLength(2).maxLength(255),
    email: vine.string().trim().email().maxLength(254),
    password: vine.string().minLength(12).maxLength(128),
    codigo_convite: vine.string().trim().minLength(1).maxLength(128),
  })
)
