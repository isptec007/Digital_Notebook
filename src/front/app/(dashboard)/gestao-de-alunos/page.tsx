
"use client";

import { useState } from "react";
import {
  Search,
  Plus,
  Users,
  UserCheck,
  UserX,
  Eye,
  Pencil,
  MoreHorizontal,
} from "lucide-react";

const students = [
  {
    id: 1,
    name: "João Manuel",
    number: "ALU-2026-001",
    gender: "Masculino",
    class: "10.ª A",
    age: 16,
    status: "Activo",
  },
  {
    id: 2,
    name: "Maria Cristiano",
    number: "ALU-2026-002",
    gender: "Feminino",
    class: "10.ª A",
    age: 15,
    status: "Activo",
  },
  {
    id: 3,
    name: "Carlos Morais",
    number: "ALU-2026-003",
    gender: "Masculino",
    class: "11.ª B",
    age: 17,
    status: "Activo",
  },
  {
    id: 4,
    name: "Antoine Griezman",
    number: "ALU-2026-004",
    gender: "Masculino",
    class: "12.ª A",
    age: 18,
    status: "Inactivo",
  },
  {
    id: 5,
    name: "Paulo Simão",
    number: "ALU-2026-005",
    gender: "Masculino",
    class: "11.ª A",
    age: 17,
    status: "Activo",
  },
  {
    id: 6,
    name: "Isabel Vuvukieto",
    number: "ALU-2026-006",
    gender: "Feminino",
    class: "10.ª B",
    age: 16,
    status: "Activo",
  },
];

export default function GestaoDeAlunos() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("Todos");
  const [classFilter, setClassFilter] = useState("Todas");

  const filteredStudents = students.filter((student) => {
    const matchesSearch =
      student.name.toLowerCase().includes(search.toLowerCase()) ||
      student.number.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === "Todos" || student.status === statusFilter;

    const matchesClass =
      classFilter === "Todas" || student.class === classFilter;

    return matchesSearch && matchesStatus && matchesClass;
  });

  return (
    <div>
      {/* Cabeçalho */}
      <section className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">
            Gestão de Alunos
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Consulte e acompanhe os alunos da instituição.
          </p>
        </div>

        <button
          type="button"
          onClick={() => alert("Formulário de registo de aluno será implementado a seguir.")}
          className="flex items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
        >
          <Plus size={18} />
          Novo aluno
        </button>
      </section>

      {/* Indicadores */}
      <section className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <article className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-500">Total de alunos</p>
            <Users size={21} className="text-blue-600" />
          </div>
          <p className="mt-3 text-2xl font-bold">348</p>
          <p className="mt-1 text-xs text-slate-400">Alunos registados</p>
        </article>

        <article className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-500">Alunos activos</p>
            <UserCheck size={21} className="text-green-600" />
          </div>
          <p className="mt-3 text-2xl font-bold">326</p>
          <p className="mt-1 text-xs text-slate-400">Matrículas activas</p>
        </article>

        <article className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-500">Alunos inactivos</p>
            <UserX size={21} className="text-amber-600" />
          </div>
          <p className="mt-3 text-2xl font-bold">22</p>
          <p className="mt-1 text-xs text-slate-400">Matrículas inactivas</p>
        </article>
      </section>

      {/* Lista de alunos */}
      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">

        <div className="flex flex-col justify-between gap-4 border-b border-slate-100 p-5 xl:flex-row xl:items-center">
          <div>
            <h2 className="font-semibold">Lista de alunos</h2>
            <p className="mt-1 text-xs text-slate-500">
              Informação dos alunos registados.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            {/* Pesquisa */}
            <div className="relative">
              <Search
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Nome ou número..."
                className="w-full rounded-lg border border-slate-200 py-2 pl-9 pr-3 text-sm outline-none focus:border-blue-500 sm:w-56"
              />
            </div>

            {/* Filtro por turma */}
            <select
              value={classFilter}
              onChange={(event) => setClassFilter(event.target.value)}
              className="rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-blue-500"
            >
              <option value="Todas">Todas as turmas</option>
              <option value="10.ª A">10.ª A</option>
              <option value="10.ª B">10.ª B</option>
              <option value="11.ª A">11.ª A</option>
              <option value="11.ª B">11.ª B</option>
              <option value="12.ª A">12.ª A</option>
            </select>

            {/* Filtro por estado */}
            <select
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
              className="rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-blue-500"
            >
              <option value="Todos">Todos os estados</option>
              <option value="Activo">Activos</option>
              <option value="Inactivo">Inactivos</option>
            </select>
          </div>
        </div>

        {/* Tabela */}
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-5 py-4 font-medium">Aluno</th>
                <th className="px-5 py-4 font-medium">N.º de matrícula</th>
                <th className="px-5 py-4 font-medium">Turma</th>
                <th className="px-5 py-4 font-medium">Idade</th>
                <th className="px-5 py-4 font-medium">Estado</th>
                <th className="px-5 py-4 font-medium">Acções</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {filteredStudents.map((student) => (
                <tr key={student.id} className="transition hover:bg-slate-50">

                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-50 text-sm font-semibold text-blue-700">
                        {student.name
                          .split(" ")
                          .map((part) => part[0])
                          .slice(0, 2)
                          .join("")}
                      </div>

                      <div>
                        <p className="text-sm font-semibold">
                          {student.name}
                        </p>
                        <p className="text-xs text-slate-400">
                          {student.gender}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-5 py-4 text-sm text-slate-600">
                    {student.number}
                  </td>

                  <td className="px-5 py-4 text-sm text-slate-600">
                    {student.class}
                  </td>

                  <td className="px-5 py-4 text-sm text-slate-600">
                    {student.age} anos
                  </td>

                  <td className="px-5 py-4">
                    <span className={`rounded-full px-3 py-1 text-xs font-medium ${
                      student.status === "Activo"
                        ? "bg-green-50 text-green-700"
                        : "bg-slate-100 text-slate-600"
                    }`}>
                      {student.status}
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        title="Consultar aluno"
                        aria-label={`Consultar ${student.name}`}
                        className="rounded-lg p-2 text-slate-500 hover:bg-blue-50 hover:text-blue-600"
                      >
                        <Eye size={17} />
                      </button>

                      <button
                        type="button"
                        title="Editar aluno"
                        aria-label={`Editar ${student.name}`}
                        className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
                      >
                        <Pencil size={17} />
                      </button>

                      <button
                        type="button"
                        title="Mais opções"
                        aria-label={`Mais opções para ${student.name}`}
                        className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
                      >
                        <MoreHorizontal size={17} />
                      </button>
                    </div>
                  </td>

                </tr>
              ))}

              {filteredStudents.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-5 py-10 text-center text-sm text-slate-500">
                    Nenhum aluno encontrado.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="border-t border-slate-100 px-5 py-4 text-xs text-slate-500">
          A apresentar {filteredStudents.length} de {students.length} alunos.
        </div>
      </section>
    </div>
  );
}
