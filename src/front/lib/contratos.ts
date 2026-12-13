export type Perfil = {
  id_usuario: number;
  nome: string | null;
  email: string;
  tipo: "COORDENADOR" | "ADMIN";
};

export type Turma = {
  id: number;
  codigo: string;
  nome: string;
  ano_lectivo: string;
};

export type TurmaListado = Turma & { total_alunos: number };

export type Aluno = {
  id: number;
  nome: string;
  numero_processo: string;
  turma_id: number;
  turma: Turma;
};

export type Ocorrencia = {
  id: number;
  titulo: string;
  ocorrida_em: string;
  local: string;
  descricao: string;
};

export type OcorrenciaListada = Ocorrencia & { total_envolvidos: number; tem_medidas: boolean };

export type Envolvimento = { aluno_id: number; turma_id_na_ocorrencia: number };

export type Medida = {
  id: number;
  descricao: string;
  data_decisao: string;
};

export type OcorrenciaDetalhe = Ocorrencia & {
  autor: { nome: string | null };
  envolvidos: (Envolvimento & { aluno: Aluno; turmaNaOcorrencia: Turma; medidas: Medida[] })[];
};

export type MedidaListada = Medida & { envolvimento: { aluno_id: number; aluno: Aluno } };

export type HistoricoAluno = {
  aluno: Aluno;
  envolvimentos: (Envolvimento & {
    ocorrencia: Ocorrencia;
    turmaNaOcorrencia: Turma;
    medidas: Medida[];
  })[];
};

export type Pagina<T> = {
  data: T[];
  meta: { total: number; current_page: number; last_page: number };
};

export type VisaoGeral = {
  totais: Record<"turmas" | "alunos" | "ocorrencias" | "medidas", number>;
  ano_lectivo: string | null;
  ocorrencias_recentes: OcorrenciaListada[];
};
