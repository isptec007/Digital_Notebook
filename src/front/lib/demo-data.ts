export type Turma = { id: number; codigo: string; nome: string; ano_lectivo: string };
export type Aluno = { id: number; nome: string; numero_processo: string; turma_id: number };
export type Envolvimento = { aluno_id: number; turma_id_na_ocorrencia: number };
export type Ocorrencia = {
  id: number;
  titulo: string;
  ocorrida_em: string;
  local: string;
  descricao: string;
  autor: string;
  alunos: Envolvimento[];
};
export type Medida = {
  id: number;
  ocorrencia_id: number;
  aluno_id: number;
  descricao: string;
  data_decisao: string;
};
export type Caderneta = {
  turmas: Turma[];
  alunos: Aluno[];
  ocorrencias: Ocorrencia[];
  medidas: Medida[];
};

export const contaDemo = {
  email: "coordenador@example.test",
  password: "demo-notebook-2026",
  nome: "Maria André",
};

const alunos: Aluno[] = [
  { id: 1, nome: "João Manuel", numero_processo: "P-2026-001", turma_id: 2 },
  { id: 2, nome: "Beatriz Lopes", numero_processo: "P-2026-002", turma_id: 1 },
  { id: 3, nome: "Mateus António", numero_processo: "P-2026-003", turma_id: 3 },
  { id: 4, nome: "Sara Domingos", numero_processo: "P-2026-004", turma_id: 4 },
  { id: 5, nome: "Rafael Miguel", numero_processo: "P-2026-005", turma_id: 5 },
  { id: 6, nome: "Inês Paulo", numero_processo: "P-2026-006", turma_id: 6 },
  { id: 7, nome: "Diana Sebastião", numero_processo: "P-2026-007", turma_id: 1 },
  { id: 8, nome: "Lucas Fernandes", numero_processo: "P-2026-008", turma_id: 2 },
  { id: 9, nome: "Marta Gomes", numero_processo: "P-2026-009", turma_id: 3 },
  { id: 10, nome: "Nelson Costa", numero_processo: "P-2026-010", turma_id: 4 },
  { id: 11, nome: "Sónia José", numero_processo: "P-2026-011", turma_id: 5 },
  { id: 12, nome: "Tiago Filipe", numero_processo: "P-2026-012", turma_id: 6 },
];

export const dadosDemo: Caderneta = {
  turmas: [
    { id: 1, codigo: "10A", nome: "10.ª A", ano_lectivo: "2026/2027" },
    { id: 2, codigo: "10B", nome: "10.ª B", ano_lectivo: "2026/2027" },
    { id: 3, codigo: "11A", nome: "11.ª A", ano_lectivo: "2026/2027" },
    { id: 4, codigo: "11B", nome: "11.ª B", ano_lectivo: "2026/2027" },
    { id: 5, codigo: "12A", nome: "12.ª A", ano_lectivo: "2026/2027" },
    { id: 6, codigo: "12B", nome: "12.ª B", ano_lectivo: "2026/2027" },
  ],
  alunos,
  ocorrencias: [
    {
      id: 1,
      titulo: "Conflito no intervalo",
      ocorrida_em: "2026-12-11T10:35:00+01:00",
      local: "Pátio central",
      descricao:
        "Foi registado um desentendimento durante o intervalo. Os alunos foram encaminhados para a coordenação para relatar o sucedido.",
      autor: contaDemo.nome,
      alunos: [
        { aluno_id: 1, turma_id_na_ocorrencia: 1 },
        { aluno_id: 3, turma_id_na_ocorrencia: 3 },
      ],
    },
    {
      id: 2,
      titulo: "Atrasos à primeira aula",
      ocorrida_em: "2026-12-10T08:10:00+01:00",
      local: "Sala 12",
      descricao: "A coordenação registou três chegadas tardias à primeira aula no decorrer da semana.",
      autor: contaDemo.nome,
      alunos: [{ aluno_id: 4, turma_id_na_ocorrencia: 4 }],
    },
    {
      id: 3,
      titulo: "Interrupção da actividade lectiva",
      ocorrida_em: "2026-12-09T14:20:00+01:00",
      local: "Sala 7",
      descricao: "A aula foi interrompida e o aluno foi ouvido pela coordenação.",
      autor: contaDemo.nome,
      alunos: [{ aluno_id: 5, turma_id_na_ocorrencia: 5 }],
    },
    {
      id: 4,
      titulo: "Dano em material da biblioteca",
      ocorrida_em: "2026-12-07T11:45:00+01:00",
      local: "Biblioteca",
      descricao: "A biblioteca comunicou o dano de um exemplar utilizado durante a aula.",
      autor: contaDemo.nome,
      alunos: [{ aluno_id: 2, turma_id_na_ocorrencia: 1 }],
    },
    {
      id: 5,
      titulo: "Saída antecipada da sala",
      ocorrida_em: "2026-12-04T15:15:00+01:00",
      local: "Sala 9",
      descricao: "O aluno saiu antes do fim da aula. A coordenação registou o relato do professor.",
      autor: contaDemo.nome,
      alunos: [{ aluno_id: 1, turma_id_na_ocorrencia: 1 }],
    },
  ],
  medidas: [
    {
      id: 1,
      ocorrencia_id: 1,
      aluno_id: 1,
      descricao: "Realizar uma conversa de mediação com a coordenação.",
      data_decisao: "2026-12-11",
    },
    {
      id: 2,
      ocorrencia_id: 1,
      aluno_id: 3,
      descricao: "Registar uma reflexão escrita sobre o sucedido.",
      data_decisao: "2026-12-11",
    },
    {
      id: 3,
      ocorrencia_id: 3,
      aluno_id: 5,
      descricao: "Receber uma advertência verbal e acordar regras de participação.",
      data_decisao: "2026-12-09",
    },
    {
      id: 4,
      ocorrencia_id: 5,
      aluno_id: 1,
      descricao: "Comparecer a uma reunião de acompanhamento.",
      data_decisao: "2026-12-04",
    },
  ],
};
