
"use client";

import { useState } from "react";
import {
  Plus,
  Search,
  ClipboardList,
  Clock,
  CheckCircle2,
  AlertCircle,
  X,
} from "lucide-react";

type Occurrence = {
  id: number;
  student: string;
  className: string;
  type: string;
  description: string;
  date: string;
  witness: string;
  status: string;
  registeredAt: string;
};

const initialOccurrences: Occurrence[] = [
  {
    id: 1,
    student: "João Manuel",
    className: "10.ª A",
    type: "Indisciplina",
    description: "Desrespeito pelas orientações do professor.",
    date: "2026-12-02",
    witness: "Carlos Pedro",
    status: "Pendente",
    registeredAt: "2026-12-02",
  },
  {
    id: 2,
    student: "Maria Fernandes",
    className: "10.ª B",
    type: "Atraso",
    description: "Chegada tardia à sala de aulas.",
    date: "2026-12-01",
    witness: "Ana Joaquim",
    status: "Concluída",
    registeredAt: "2026-12-01",
  },
  {
    id: 3,
    student: "Carlos António",
    className: "11.ª A",
    type: "Conflito",
    description: "Conflito verbal com outro aluno.",
    date: "2026-11-30",
    witness: "Paulo Pedro",
    status: "Em análise",
    registeredAt: "2026-11-30",
  },
];

const students = [
  { name: "João Manuel", className: "10.ª A" },
  { name: "Maria Fernandes", className: "10.ª B" },
  { name: "Carlos António", className: "11.ª A" },
  { name: "Ana Joaquim", className: "11.ª B" },
  { name: "Paulo Pedro", className: "12.ª A" },
];

const occurrenceTypes = [
  "Indisciplina",
  "Atraso",
  "Falta de comparência",
  "Conflito",
  "Dano material",
  "Desrespeito",
  "Outros",
];

export default function GestaoDeOcorrencias() {
  const [occurrences, setOccurrences] = useState(initialOccurrences);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("Todos");
  const [showForm, setShowForm] = useState(false);

  const [student, setStudent] = useState("");
  const [type, setType] = useState("");
  const [date, setDate] = useState("");
  const [description, setDescription] = useState("");
  const [witness, setWitness] = useState("");
  const [status, setStatus] = useState("Pendente");

  const selectedStudent = students.find(
    (item) => item.name === student
  );

  const filteredOccurrences = occurrences.filter((item) => {
    const matchesSearch =
      item.student.toLowerCase().includes(search.toLowerCase()) ||
      item.className.toLowerCase().includes(search.toLowerCase()) ||
      item.type.toLowerCase().includes(search.toLowerCase()) ||
      item.witness.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === "Todos" || item.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!student || !type || !date || !description.trim()) {
      return;
    }

    const newOccurrence: Occurrence = {
      id: Date.now(),
      student,
      className: selectedStudent?.className ?? "",
      type,
      description: description.trim(),
      date,
      witness: witness.trim() || "Não indicada",
      status,
      registeredAt: new Date().toISOString().slice(0, 10),
    };

    setOccurrences((previous) => [
      newOccurrence,
      ...previous,
    ]);

    setStudent("");
    setType("");
    setDate("");
    setDescription("");
    setWitness("");
    setStatus("Pendente");
    setShowForm(false);
  }

  const pendingCount = occurrences.filter(
    (item) => item.status === "Pendente"
  ).length;

  const analysisCount = occurrences.filter(
    (item) => item.status === "Em análise"
  ).length;

  const completedCount = occurrences.filter(
    (item) => item.status === "Concluída"
  ).length;

  return (
    <div>
      {/* Cabeçalho */}
      <section className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">
            Ocorrências Escolares
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Registe, consulte e acompanhe as ocorrências escolares.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowForm(true)}
          className="flex items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
        >
          <Plus size={18} />
          Nova ocorrência
        </button>
      </section>

      {/* Indicadores */}
      <section className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">

        <article className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-500">Pendentes</p>
            <AlertCircle size={21} className="text-amber-600" />
          </div>
          <p className="mt-3 text-2xl font-bold">{pendingCount}</p>
          <p className="mt-1 text-xs text-slate-400">
            Aguardam acompanhamento
          </p>
        </article>

        <article className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-500">Em análise</p>
            <Clock size={21} className="text-blue-600" />
          </div>
          <p className="mt-3 text-2xl font-bold">{analysisCount}</p>
          <p className="mt-1 text-xs text-slate-400">
            Em acompanhamento
          </p>
        </article>

        <article className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-500">Concluídas</p>
            <CheckCircle2 size={21} className="text-green-600" />
          </div>
          <p className="mt-3 text-2xl font-bold">{completedCount}</p>
          <p className="mt-1 text-xs text-slate-400">
            Ocorrências resolvidas
          </p>
        </article>
      </section>

      {/* Histórico */}
      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">

        <div className="flex flex-col justify-between gap-4 border-b border-slate-100 p-5 xl:flex-row xl:items-center">
          <div>
            <h2 className="font-semibold">Histórico de ocorrências</h2>
            <p className="mt-1 text-xs text-slate-500">
              Consulta dos registos efectuados.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative">
              <Search
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Pesquisar ocorrência..."
                className="w-full rounded-lg border border-slate-200 py-2 pl-9 pr-3 text-sm outline-none focus:border-blue-500 sm:w-60"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
              className="rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-blue-500"
            >
              <option value="Todos">Todos os estados</option>
              <option value="Pendente">Pendentes</option>
              <option value="Em análise">Em análise</option>
              <option value="Concluída">Concluídas</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-5 py-4 font-medium">Aluno</th>
                <th className="px-5 py-4 font-medium">Turma</th>
                <th className="px-5 py-4 font-medium">Tipo</th>
                <th className="px-5 py-4 font-medium">Data</th>
                <th className="px-5 py-4 font-medium">Testemunha</th>
                <th className="px-5 py-4 font-medium">Estado</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {filteredOccurrences.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50">
                  <td className="px-5 py-4 text-sm font-semibold">
                    {item.student}
                  </td>

                  <td className="px-5 py-4 text-sm text-slate-600">
                    {item.className}
                  </td>

                  <td className="px-5 py-4 text-sm text-slate-600">
                    {item.type}
                  </td>

                  <td className="px-5 py-4 text-sm text-slate-600">
                    {new Date(`${item.date}T00:00:00`).toLocaleDateString("pt-PT")}
                  </td>

                  <td className="px-5 py-4 text-sm text-slate-600">
                    {item.witness}
                  </td>

                  <td className="px-5 py-4">
                    <span className={`rounded-full px-3 py-1 text-xs font-medium ${
                      item.status === "Pendente"
                        ? "bg-amber-50 text-amber-700"
                        : item.status === "Em análise"
                          ? "bg-blue-50 text-blue-700"
                          : "bg-green-50 text-green-700"
                    }`}>
                      {item.status}
                    </span>
                  </td>
                </tr>
              ))}

              {filteredOccurrences.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-5 py-10 text-center text-sm text-slate-500">
                    Nenhuma ocorrência encontrada.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="border-t border-slate-100 px-5 py-4 text-xs text-slate-500">
          {filteredOccurrences.length} ocorrência(s) encontrada(s).
        </div>
      </section>

      {/* Formulário de registo */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4">
          <section className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-xl">

            <div className="flex items-center justify-between border-b border-slate-100 p-6">
              <div>
                <h2 className="text-lg font-bold">
                  Registar ocorrência
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Preencha os dados da ocorrência escolar.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setShowForm(false)}
                aria-label="Fechar formulário"
                className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5 p-6">

              {/* Aluno e turma */}
              <div>
                <label htmlFor="student" className="mb-2 block text-sm font-medium text-slate-700">
                  Aluno envolvido *
                </label>

                <select
                  id="student"
                  required
                  value={student}
                  onChange={(event) => setStudent(event.target.value)}
                  className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500"
                >
                  <option value="">Seleccionar aluno</option>
                  {students.map((item) => (
                    <option key={item.name} value={item.name}>
                      {item.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Turma
                </label>

                <div className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-600">
                  {selectedStudent?.className || "A turma será preenchida automaticamente."}
                </div>
              </div>

              {/* Tipo e data */}
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="type" className="mb-2 block text-sm font-medium text-slate-700">
                    Tipo de ocorrência *
                  </label>

                  <select
                    id="type"
                    required
                    value={type}
                    onChange={(event) => setType(event.target.value)}
                    className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500"
                  >
                    <option value="">Seleccionar tipo</option>
                    {occurrenceTypes.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="date" className="mb-2 block text-sm font-medium text-slate-700">
                    Data da ocorrência *
                  </label>

                  <input
                    id="date"
                    type="date"
                    required
                    value={date}
                    onChange={(event) => setDate(event.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              {/* Testemunha */}
              <div>
                <label htmlFor="witness" className="mb-2 block text-sm font-medium text-slate-700">
                  Testemunha
                </label>

                <input
                  id="witness"
                  type="text"
                  value={witness}
                  onChange={(event) => setWitness(event.target.value)}
                  placeholder="Nome da testemunha (se existir)"
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none focus:border-blue-500"
                />
                <p className="mt-1 text-xs text-slate-400">
                  Pode indicar um aluno, professor ou funcionário.
                </p>
              </div>

              {/* Descrição */}
              <div>
                <label htmlFor="description" className="mb-2 block text-sm font-medium text-slate-700">
                  Descrição da ocorrência *
                </label>

                <textarea
                  id="description"
                  required
                  rows={4}
                  value={description}
                  onChange={(event) => setDescription(event.target.value)}
                  placeholder="Descreva detalhadamente o que aconteceu..."
                  className="w-full resize-y rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none focus:border-blue-500"
                />
              </div>

              {/* Estado */}
              <div>
                <label htmlFor="status" className="mb-2 block text-sm font-medium text-slate-700">
                  Estado inicial
                </label>

                <select
                  id="status"
                  value={status}
                  onChange={(event) => setStatus(event.target.value)}
                  className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500"
                >
                  <option value="Pendente">Pendente</option>
                  <option value="Em análise">Em análise</option>
                </select>
              </div>

              <div className="flex justify-end gap-3 border-t border-slate-100 pt-5">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50"
                >
                  Cancelar
                </button>

                <button
                  type="submit"
                  className="flex items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
                >
                  <Plus size={17} />
                  Registar ocorrência
                </button>
              </div>

            </form>
          </section>
        </div>
      )}
    </div>
  );
}
