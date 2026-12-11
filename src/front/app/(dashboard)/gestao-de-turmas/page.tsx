
"use client";

import { useState } from "react";
import {
  Search,
  Plus,
  GraduationCap,
  MoreHorizontal,
  Users,
  Eye,
  Pencil,
} from "lucide-react";

const initialClasses = [
  {
    id: 1,
    name: "10.ª A",
    course: "Ciências Fisicas e Biologicas",
    director: "António Mambo",
    students: 32,
    shift: "Manhã",
    status: "Activa",
  },
  {
    id: 2,
    name: "10.ª B",
    course: "Ciências Económicas e Juridicas",
    director: "Maria Sapalo",
    students: 29,
    shift: "Manhã",
    status: "Activa",
  },
  {
    id: 3,
    name: "11.ª A",
    course: "Ciências Sociais e Humanas",
    director: "Carlos Cabaça",
    students: 35,
    shift: "Tarde",
    status: "Activa",
  },
  {
    id: 4,
    name: "11.ª B",
    course: "Ciências Económicas e Juridicas",
    director: "Ana Cassequele",
    students: 30,
    shift: "Tarde",
    status: "Activa",
  },
  {
    id: 5,
    name: "12.ª A",
    course: "Ciências Fisicas e Biologicas",
    director: "Menakuanzambi António",
    students: 28,
    shift: "Manhã",
    status: "Inactiva",
  },
];

export default function GestaoDeTurmas() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("Todas");

  const filteredClasses = initialClasses.filter((turma) => {
    const matchesSearch =
      turma.name.toLowerCase().includes(search.toLowerCase()) ||
      turma.director.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === "Todas" || turma.status === filter;

    return matchesSearch && matchesFilter;
  });

  return (
    <div>
      {/* Título e acção */}
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Gestão de Turmas</h1>
          <p className="mt-1 text-sm text-slate-500">
            Consulte e acompanhe as turmas da instituição.
          </p>
        </div>

        <button
          type="button"
          onClick={() => alert("Indisponivel! Por favor, tente mais tarde.")}
          className="flex items-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
        >
          <Plus size={18} />
          Nova turma
        </button>
      </div>

      {/* Indicadores */}
      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-500">Total de turmas</p>
            <GraduationCap className="text-blue-600" size={21} />
          </div>
          <p className="mt-3 text-2xl font-bold">05</p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-500">Turmas activas</p>
            <Users className="text-green-600" size={21} />
          </div>
          <p className="mt-3 text-2xl font-bold">04</p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-500">Alunos distribuídos</p>
            <Users className="text-violet-600" size={21} />
          </div>
          <p className="mt-3 text-2xl font-bold">154</p>
        </div>
      </div>

      {/* Tabela */}
      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">

        <div className="flex flex-col justify-between gap-4 border-b border-slate-100 p-5 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-semibold">Lista de turmas</h2>
            <p className="mt-1 text-xs text-slate-500">
              Informação geral das turmas registadas.
            </p>
          </div>

          <div className="flex gap-3">
            <div className="relative">
              <Search
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Pesquisar turma..."
                className="w-full rounded-lg border border-slate-200 py-2 pl-9 pr-3 text-sm outline-none focus:border-blue-500 sm:w-56"
              />
            </div>

            <select
              value={filter}
              onChange={(event) => setFilter(event.target.value)}
              className="rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-blue-500"
            >
              <option value="Todas">Todas</option>
              <option value="Activa">Activas</option>
              <option value="Inactiva">Inactivas</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-5 py-4 font-medium">Turma</th>
                <th className="px-5 py-4 font-medium">Curso</th>
                <th className="px-5 py-4 font-medium">Director de turma</th>
                <th className="px-5 py-4 font-medium">Alunos</th>
                <th className="px-5 py-4 font-medium">Turno</th>
                <th className="px-5 py-4 font-medium">Estado</th>
                <th className="px-5 py-4 font-medium">Acções</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {filteredClasses.map((turma) => (
                <tr key={turma.id} className="transition hover:bg-slate-50">
                  <td className="px-5 py-4 text-sm font-semibold">
                    {turma.name}
                  </td>

                  <td className="px-5 py-4 text-sm text-slate-600">
                    {turma.course}
                  </td>

                  <td className="px-5 py-4 text-sm text-slate-600">
                    {turma.director}
                  </td>

                  <td className="px-5 py-4 text-sm text-slate-600">
                    {turma.students}
                  </td>

                  <td className="px-5 py-4 text-sm text-slate-600">
                    {turma.shift}
                  </td>

                  <td className="px-5 py-4">
                    <span className={`rounded-full px-3 py-1 text-xs font-medium ${
                      turma.status === "Activa"
                        ? "bg-green-50 text-green-700"
                        : "bg-slate-100 text-slate-600"
                    }`}>
                      {turma.status}
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        aria-label={`Consultar ${turma.name}`}
                        title="Consultar"
                        className="rounded-lg p-2 text-slate-500 hover:bg-blue-50 hover:text-blue-600"
                      >
                        <Eye size={17} />
                      </button>

                      <button
                        type="button"
                        aria-label={`Editar ${turma.name}`}
                        title="Editar"
                        className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
                      >
                        <Pencil size={17} />
                      </button>

                      <button
                        type="button"
                        aria-label={`Mais opções para ${turma.name}`}
                        title="Mais opções"
                        className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
                      >
                        <MoreHorizontal size={17} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredClasses.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-5 py-10 text-center text-sm text-slate-500">
                    Nenhuma turma encontrada.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="border-t border-slate-100 px-5 py-4 text-xs text-slate-500">
          A apresentar {filteredClasses.length} de {initialClasses.length} turmas.
        </div>
      </section>
    </div>
  );
}
