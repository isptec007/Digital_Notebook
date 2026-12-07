
"use client";

import { useMemo, useState } from "react";
import {
  Search,
  UserRound,
  ClipboardList,
  ClipboardCheck,
  Clock,
  CheckCircle2,
  CalendarDays,
  Eye,
  X,
  GraduationCap,
  User,
} from "lucide-react";

type Student = {
  id: string;
  name: string;
  className: string;
  age: number;
  gender: string;
  status: string;
};

type HistoryEvent = {
  id: number;
  studentId: string;
  category: "Ocorrência" | "Medida";
  title: string;
  description: string;
  date: string;
  status: "Pendente" | "Em análise" | "Em acompanhamento" | "Concluída";
  responsible: string;
  witness?: string;
};

const students: Student[] = [
  {
    id: "ALU-2026-001",
    name: "João Manuel",
    className: "10.ª A",
    age: 16,
    gender: "Masculino",
    status: "Activo",
  },
  {
    id: "ALU-2026-002",
    name: "Maria Fernandes",
    className: "10.ª B",
    age: 15,
    gender: "Feminino",
    status: "Activo",
  },
  {
    id: "ALU-2026-003",
    name: "Carlos António",
    className: "11.ª A",
    age: 17,
    gender: "Masculino",
    status: "Activo",
  },
  {
    id: "ALU-2026-004",
    name: "Ana Joaquim",
    className: "11.ª B",
    age: 18,
    gender: "Feminino",
    status: "Inactivo",
  },
  {
    id: "ALU-2026-005",
    name: "Paulo Pedro",
    className: "12.ª A",
    age: 17,
    gender: "Masculino",
    status: "Activo",
  },
];

const historyEvents: HistoryEvent[] = [
  {
    id: 1,
    studentId: "ALU-2026-001",
    category: "Ocorrência",
    title: "Indisciplina",
    description:
      "Desrespeito pelas orientações dadas pelo professor durante a aula.",
    date: "2026-12-02",
    status: "Em análise",
    responsible: "Coordenador de turno",
    witness: "Carlos Pedro",
  },
  {
    id: 2,
    studentId: "ALU-2026-001",
    category: "Medida",
    title: "Advertência verbal",
    description:
      "Orientação sobre o cumprimento das regras de comportamento na sala.",
    date: "2026-12-02",
    status: "Em acompanhamento",
    responsible: "Coordenador de turno",
  },
  {
    id: 3,
    studentId: "ALU-2026-001",
    category: "Ocorrência",
    title: "Atraso",
    description: "Chegada tardia à primeira aula.",
    date: "2026-11-20",
    status: "Concluída",
    responsible: "Director de turma",
    witness: "Ana Joaquim",
  },
  {
    id: 4,
    studentId: "ALU-2026-001",
    category: "Medida",
    title: "Comunicação ao encarregado",
    description:
      "Comunicação da situação ao encarregado de educação.",
    date: "2026-11-20",
    status: "Concluída",
    responsible: "Director de turma",
  },
  {
    id: 5,
    studentId: "ALU-2026-002",
    category: "Ocorrência",
    title: "Atraso",
    description: "Chegada tardia à sala de aula.",
    date: "2026-12-01",
    status: "Concluída",
    responsible: "Coordenador de turno",
    witness: "Ana Joaquim",
  },
  {
    id: 6,
    studentId: "ALU-2026-003",
    category: "Ocorrência",
    title: "Conflito",
    description: "Conflito verbal com outro aluno.",
    date: "2026-11-30",
    status: "Pendente",
    responsible: "Coordenador de turno",
    witness: "Paulo Pedro",
  },
];

function formatDate(date: string) {
  return new Date(`${date}T00:00:00`).toLocaleDateString("pt-PT", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}

export default function StudentHistoryPage() {
  const [search, setSearch] = useState("");
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [selectedEvent, setSelectedEvent] =
    useState<HistoryEvent | null>(null);
  const [categoryFilter, setCategoryFilter] = useState("Todas");

  const filteredStudents = students.filter((student) => {
    const query = search.toLowerCase();

    return (
      student.name.toLowerCase().includes(query) ||
      student.id.toLowerCase().includes(query) ||
      student.className.toLowerCase().includes(query)
    );
  });

  const studentHistory = useMemo(() => {
    if (!selectedStudent) return [];

    return historyEvents
      .filter((event) => event.studentId === selectedStudent.id)
      .filter(
        (event) =>
          categoryFilter === "Todas" || event.category === categoryFilter
      )
      .sort((a, b) => b.date.localeCompare(a.date));
  }, [selectedStudent, categoryFilter]);

  const occurrences = studentHistory.filter(
    (event) => event.category === "Ocorrência"
  );

  const measures = studentHistory.filter(
    (event) => event.category === "Medida"
  );

  const pending = studentHistory.filter(
    (event) => ["Pendente", "Em análise", "Em acompanhamento"].includes(event.status)
  ).length;

  const completed = studentHistory.filter(
    (event) => event.status === "Concluída"
  ).length;

  const statusStyles: Record<HistoryEvent["status"], string> = {
    Pendente: "bg-red-50 text-red-700",
    "Em análise": "bg-amber-50 text-amber-700",
    "Em acompanhamento": "bg-blue-50 text-blue-700",
    Concluída: "bg-green-50 text-green-700",
  };

  return (
    <div className="space-y-7">
      {/* Cabeçalho */}
      <div>
        <h1 className="text-2xl font-bold text-slate-800">
          Histórico do Aluno
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Consulta o percurso de acompanhamento e as ocorrências registadas
          para cada aluno.
        </p>
      </div>

      {/* Pesquisa de aluno */}
      <div className="rounded-xl border border-slate-200 bg-white p-5">
        <div className="mb-4 flex items-center gap-2">
          <Search size={18} className="text-slate-500" />
          <h2 className="font-semibold text-slate-800">
            Seleccionar aluno
          </h2>
        </div>

        <div className="relative">
          <Search
            size={17}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Pesquisar por nome, matrícula ou turma..."
            className="w-full rounded-lg border border-slate-200 py-2.5 pl-10 pr-3 text-sm outline-none focus:border-blue-500"
          />
        </div>

        {search && (
          <div className="mt-3 divide-y divide-slate-100 rounded-lg border border-slate-200">
            {filteredStudents.map((student) => (
              <button
                key={student.id}
                onClick={() => {
                  setSelectedStudent(student);
                  setSearch("");
                  setCategoryFilter("Todas");
                }}
                className="flex w-full items-center justify-between p-3 text-left hover:bg-slate-50"
              >
                <div>
                  <p className="text-sm font-medium text-slate-800">
                    {student.name}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    {student.id} · {student.className}
                  </p>
                </div>
                <Eye size={17} className="text-slate-400" />
              </button>
            ))}

            {filteredStudents.length === 0 && (
              <p className="p-4 text-center text-sm text-slate-500">
                Nenhum aluno encontrado.
              </p>
            )}
          </div>
        )}
      </div>

      {/* Estado inicial */}
      {!selectedStudent && (
        <div className="rounded-xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
          <UserRound size={42} className="mx-auto text-slate-300" />
          <h2 className="mt-4 font-semibold text-slate-700">
            Nenhum aluno seleccionado
          </h2>
          <p className="mt-2 text-sm text-slate-500">
            Pesquisa e selecciona um aluno para consultar o seu histórico.
          </p>
        </div>
      )}

      {selectedStudent && (
        <>
          {/* Identificação */}
          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <div className="flex items-start gap-5">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-700">
                <UserRound size={30} />
              </div>

              <div className="flex-1">
                <div className="flex items-start justify-between">
                  <div>
                    <h2 className="text-xl font-bold text-slate-800">
                      {selectedStudent.name}
                    </h2>
                    <p className="mt-1 text-sm text-slate-500">
                      Matrícula: {selectedStudent.id}
                    </p>
                  </div>

                  <button
                    onClick={() => {
                      setSelectedStudent(null);
                      setCategoryFilter("Todas");
                    }}
                    className="flex items-center gap-2 text-sm text-slate-500 hover:text-blue-700"
                  >
                    <X size={16} />
                    Alterar aluno
                  </button>
                </div>

                <div className="mt-5 flex flex-wrap gap-x-8 gap-y-3 text-sm">
                  <div className="flex items-center gap-2 text-slate-600">
                    <GraduationCap size={17} className="text-slate-400" />
                    Turma: <strong>{selectedStudent.className}</strong>
                  </div>
                  <div className="flex items-center gap-2 text-slate-600">
                    <User size={17} className="text-slate-400" />
                    Idade: <strong>{selectedStudent.age} anos</strong>
                  </div>
                  <div className="text-slate-600">
                    Sexo: <strong>{selectedStudent.gender}</strong>
                  </div>
                  <div>
                    <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-medium text-green-700">
                      {selectedStudent.status}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Indicadores */}
          <div className="grid grid-cols-4 gap-4">
            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <div className="flex items-center justify-between">
                <p className="text-sm text-slate-500">Ocorrências</p>
                <ClipboardList size={20} className="text-purple-600" />
              </div>
              <p className="mt-3 text-2xl font-bold text-slate-800">
                {occurrences.length}
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <div className="flex items-center justify-between">
                <p className="text-sm text-slate-500">Medidas aplicadas</p>
                <ClipboardCheck size={20} className="text-blue-600" />
              </div>
              <p className="mt-3 text-2xl font-bold text-slate-800">
                {measures.length}
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <div className="flex items-center justify-between">
                <p className="text-sm text-slate-500">Em acompanhamento</p>
                <Clock size={20} className="text-amber-600" />
              </div>
              <p className="mt-3 text-2xl font-bold text-slate-800">
                {pending}
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <div className="flex items-center justify-between">
                <p className="text-sm text-slate-500">Concluídas</p>
                <CheckCircle2 size={20} className="text-green-600" />
              </div>
              <p className="mt-3 text-2xl font-bold text-slate-800">
                {completed}
              </p>
            </div>
          </div>

          {/* Linha cronológica */}
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 p-5">
              <div>
                <h2 className="font-semibold text-slate-800">
                  Histórico de acompanhamento
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Registo cronológico de ocorrências e medidas.
                </p>
              </div>

              <select
                value={categoryFilter}
                onChange={(event) => setCategoryFilter(event.target.value)}
                className="rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
              >
                <option value="Todas">Todos os registos</option>
                <option value="Ocorrência">Ocorrências</option>
                <option value="Medida">Medidas</option>
              </select>
            </div>

            <div className="p-6">
              {studentHistory.length > 0 ? (
                <div className="space-y-6">
                  {studentHistory.map((event) => (
                    <div key={event.id} className="relative flex gap-4">
                      <div className="relative flex flex-col items-center">
                        <div
                          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
                            event.category === "Ocorrência"
                              ? "bg-purple-50 text-purple-600"
                              : "bg-blue-50 text-blue-600"
                          }`}
                        >
                          {event.category === "Ocorrência" ? (
                            <ClipboardList size={19} />
                          ) : (
                            <ClipboardCheck size={19} />
                          )}
                        </div>
                        <div className="absolute top-11 h-full w-px bg-slate-200" />
                      </div>

                      <div className="min-w-0 flex-1 pb-2">
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <div>
                            <span className="text-xs font-medium uppercase tracking-wide text-slate-400">
                              {event.category}
                            </span>
                            <h3 className="mt-1 font-semibold text-slate-800">
                              {event.title}
                            </h3>
                          </div>

                          <span
                            className={`rounded-full px-3 py-1 text-xs font-medium ${statusStyles[event.status]}`}
                          >
                            {event.status}
                          </span>
                        </div>

                        <p className="mt-2 text-sm leading-6 text-slate-600">
                          {event.description}
                        </p>

                        <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-400">
                          <span className="flex items-center gap-1.5">
                            <CalendarDays size={14} />
                            {formatDate(event.date)}
                          </span>
                          <span>
                            Responsável: {event.responsible}
                          </span>
                        </div>

                        <button
                          onClick={() => setSelectedEvent(event)}
                          className="mt-3 flex items-center gap-1.5 text-xs font-medium text-blue-700 hover:text-blue-900"
                        >
                          <Eye size={14} />
                          Consultar detalhes
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="py-12 text-center">
                  <ClipboardList
                    size={36}
                    className="mx-auto text-slate-300"
                  />
                  <p className="mt-3 text-sm text-slate-500">
                    Não existem registos nesta categoria.
                  </p>
                </div>
              )}
            </div>
          </div>
        </>
      )}

      {/* Modal de detalhes */}
      {selectedEvent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4">
          <div className="w-full max-w-lg rounded-xl bg-white p-6 shadow-xl">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <span className="text-xs font-medium uppercase text-slate-400">
                  {selectedEvent.category}
                </span>
                <h2 className="mt-1 text-lg font-bold text-slate-800">
                  {selectedEvent.title}
                </h2>
              </div>

              <button
                onClick={() => setSelectedEvent(null)}
                className="text-slate-400 hover:text-slate-700"
              >
                <X size={21} />
              </button>
            </div>

            <div className="space-y-4 text-sm">
              <div>
                <p className="mb-1 text-slate-500">Descrição</p>
                <p className="leading-6 text-slate-800">
                  {selectedEvent.description}
                </p>
              </div>

              <div className="flex justify-between border-t border-slate-100 pt-3">
                <span className="text-slate-500">Data</span>
                <strong>{formatDate(selectedEvent.date)}</strong>
              </div>

              <div className="flex justify-between border-t border-slate-100 pt-3">
                <span className="text-slate-500">Responsável</span>
                <strong>{selectedEvent.responsible}</strong>
              </div>

              {selectedEvent.witness && (
                <div className="flex justify-between border-t border-slate-100 pt-3">
                  <span className="text-slate-500">Testemunha</span>
                  <strong>{selectedEvent.witness}</strong>
                </div>
              )}

              <div className="flex justify-between border-t border-slate-100 pt-3">
                <span className="text-slate-500">Estado</span>
                <span
                  className={`rounded-full px-3 py-1 text-xs font-medium ${statusStyles[selectedEvent.status]}`}
                >
                  {selectedEvent.status}
                </span>
              </div>
            </div>

            <button
              onClick={() => setSelectedEvent(null)}
              className="mt-6 w-full rounded-lg bg-blue-700 py-2.5 text-sm font-medium text-white hover:bg-blue-800"
            >
              Fechar
            </button>
          </div>
        </div>
      )}

      <p className="text-xs text-slate-400">
        Dados demonstrativos. O histórico será alimentado pelos registos de
        ocorrências e medidas da aplicação quando existir integração com o
        Back-end.
      </p>
    </div>
  );
}
