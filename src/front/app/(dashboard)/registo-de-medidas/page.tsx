
"use client";

import { useMemo, useState } from "react";
import {
  Plus,
  Search,
  ClipboardCheck,
  Clock,
  CheckCircle2,
  Eye,
  X,
} from "lucide-react";

type MeasureStatus = "Em acompanhamento" | "Concluída";

type Measure = {
  id: number;
  student: string;
  className: string;
  occurrence: string;
  type: string;
  description: string;
  date: string;
  responsible: string;
  status: MeasureStatus;
};

const initialMeasures: Measure[] = [
  {
    id: 1,
    student: "João Manuel",
    className: "10.ª A",
    occurrence: "Indisciplina",
    type: "Advertência verbal",
    description: "Orientação sobre o cumprimento das regras da sala.",
    date: "2026-12-02",
    responsible: "Coordenador de turno",
    status: "Em acompanhamento",
  },
  {
    id: 2,
    student: "Maria Fernandes",
    className: "10.ª B",
    occurrence: "Atraso",
    type: "Comunicação ao encarregado",
    description: "Comunicação da situação ao encarregado de educação.",
    date: "2026-12-01",
    responsible: "Coordenador de turno",
    status: "Concluída",
  },
  {
    id: 3,
    student: "Carlos António",
    className: "11.ª A",
    occurrence: "Conflito",
    type: "Mediação",
    description: "Realização de conversa de mediação entre os envolvidos.",
    date: "2026-11-30",
    responsible: "Coordenador de turno",
    status: "Em acompanhamento",
  },
];

const students = [
  { name: "João Manuel", className: "10.ª A" },
  { name: "Maria Fernandes", className: "10.ª B" },
  { name: "Carlos António", className: "11.ª A" },
  { name: "Ana Joaquim", className: "11.ª B" },
  { name: "Paulo Pedro", className: "12.ª A" },
];

const measureTypes = [
  "Advertência verbal",
  "Advertência escrita",
  "Comunicação ao encarregado",
  "Acompanhamento pedagógico",
  "Mediação",
  "Reparação de dano",
  "Outra",
];

const emptyForm = {
  student: "",
  occurrence: "",
  type: "",
  description: "",
  date: new Date().toLocaleDateString("en-CA"),
  responsible: "Coordenador de turno",
  status: "Em acompanhamento" as MeasureStatus,
};

export default function MeasuresPage() {
  const [measures, setMeasures] = useState(initialMeasures);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("Todas");
  const [showForm, setShowForm] = useState(false);
  const [selectedMeasure, setSelectedMeasure] =
    useState<Measure | null>(null);
  const [form, setForm] = useState(emptyForm);

  const selectedStudent = students.find(
    (student) => student.name === form.student
  );

  const filteredMeasures = useMemo(() => {
    return measures.filter((measure) => {
      const matchesSearch =
        measure.student.toLowerCase().includes(search.toLowerCase()) ||
        measure.type.toLowerCase().includes(search.toLowerCase()) ||
        measure.className.toLowerCase().includes(search.toLowerCase());

      const matchesStatus =
        statusFilter === "Todas" || measure.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [measures, search, statusFilter]);

  const totalMeasures = measures.length;
  const inProgress = measures.filter(
    (measure) => measure.status === "Em acompanhamento"
  ).length;
  const completed = measures.filter(
    (measure) => measure.status === "Concluída"
  ).length;

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!selectedStudent || !form.type || !form.description.trim() || !form.date) {
      return;
    }

    const newMeasure: Measure = {
      id: Date.now(),
      student: selectedStudent.name,
      className: selectedStudent.className,
      occurrence: form.occurrence.trim() || "Não associada",
      type: form.type,
      description: form.description.trim(),
      date: form.date,
      responsible: form.responsible.trim(),
      status: form.status,
    };

    setMeasures((current) => [newMeasure, ...current]);
    setForm(emptyForm);
    setShowForm(false);
  }

  function updateStatus(id: number, status: MeasureStatus) {
    setMeasures((current) =>
      current.map((measure) =>
        measure.id === id ? { ...measure, status } : measure
      )
    );

    setSelectedMeasure((current) =>
      current?.id === id ? { ...current, status } : current
    );
  }

  const statusStyles: Record<MeasureStatus, string> = {
    "Em acompanhamento": "bg-amber-50 text-amber-700",
    Concluída: "bg-green-50 text-green-700",
  };

  return (
    <div className="space-y-7">
      {/* Cabeçalho */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">
            Registo de Medidas
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Regista e acompanha as medidas aplicadas aos alunos.
          </p>
        </div>

        <button
          onClick={() => setShowForm(true)}
          className="flex items-center gap-2 rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-800"
        >
          <Plus size={17} />
          Nova medida
        </button>
      </div>

      {/* Indicadores */}
      <div className="grid grid-cols-3 gap-4">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-500">Total de medidas</p>
            <ClipboardCheck size={20} className="text-blue-600" />
          </div>
          <p className="mt-3 text-2xl font-bold text-slate-800">
            {totalMeasures}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-500">Em acompanhamento</p>
            <Clock size={20} className="text-amber-600" />
          </div>
          <p className="mt-3 text-2xl font-bold text-slate-800">
            {inProgress}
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

      {/* Histórico */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="flex items-center justify-between gap-4 border-b border-slate-200 p-5">
          <div>
            <h2 className="font-semibold text-slate-800">
              Histórico de medidas
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Consulta as medidas registadas e o seu estado.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 border-b border-slate-100 p-5">
          <div className="relative flex-1">
            <Search
              size={17}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Pesquisar por aluno, turma ou medida..."
              className="w-full rounded-lg border border-slate-200 py-2.5 pl-10 pr-3 text-sm outline-none focus:border-blue-500"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
            className="rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
          >
            <option value="Todas">Todos os estados</option>
            <option value="Em acompanhamento">Em acompanhamento</option>
            <option value="Concluída">Concluídas</option>
          </select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-slate-500">
              <tr>
                <th className="px-5 py-3 font-medium">Aluno</th>
                <th className="px-5 py-3 font-medium">Turma</th>
                <th className="px-5 py-3 font-medium">Tipo de medida</th>
                <th className="px-5 py-3 font-medium">Data</th>
                <th className="px-5 py-3 font-medium">Estado</th>
                <th className="px-5 py-3 font-medium">Acção</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {filteredMeasures.map((measure) => (
                <tr key={measure.id} className="hover:bg-slate-50">
                  <td className="px-5 py-4 font-medium text-slate-800">
                    {measure.student}
                  </td>
                  <td className="px-5 py-4 text-slate-600">
                    {measure.className}
                  </td>
                  <td className="px-5 py-4 text-slate-600">
                    {measure.type}
                  </td>
                  <td className="px-5 py-4 text-slate-600">
                    {new Date(`${measure.date}T00:00:00`).toLocaleDateString("pt-PT")}
                  </td>
                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-medium ${statusStyles[measure.status]}`}
                    >
                      {measure.status}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <button
                      onClick={() => setSelectedMeasure(measure)}
                      title="Consultar medida"
                      className="text-slate-500 hover:text-blue-700"
                    >
                      <Eye size={18} />
                    </button>
                  </td>
                </tr>
              ))}

              {filteredMeasures.length === 0 && (
                <tr>
                  <td
                    colSpan={6}
                    className="px-5 py-10 text-center text-slate-500"
                  >
                    Não foram encontradas medidas.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal de registo */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4">
          <form
            onSubmit={handleSubmit}
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl bg-white p-6 shadow-xl"
          >
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-slate-800">
                  Registar nova medida
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Preenche os dados da medida aplicada.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="text-slate-400 hover:text-slate-700"
              >
                <X size={21} />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-2">
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Aluno *
                </label>
                <select
                  required
                  value={form.student}
                  onChange={(event) =>
                    setForm({ ...form, student: event.target.value })
                  }
                  className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
                >
                  <option value="">Seleccionar aluno</option>
                  {students.map((student) => (
                    <option key={student.name} value={student.name}>
                      {student.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Turma
                </label>
                <input
                  readOnly
                  value={selectedStudent?.className ?? ""}
                  placeholder="Preenchida automaticamente"
                  className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-500 outline-none"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Ocorrência associada
                </label>
                <input
                  value={form.occurrence}
                  onChange={(event) =>
                    setForm({ ...form, occurrence: event.target.value })
                  }
                  placeholder="Ex.: Indisciplina"
                  className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Tipo de medida *
                </label>
                <select
                  required
                  value={form.type}
                  onChange={(event) =>
                    setForm({ ...form, type: event.target.value })
                  }
                  className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
                >
                  <option value="">Seleccionar medida</option>
                  {measureTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Data de aplicação *
                </label>
                <input
                  required
                  type="date"
                  value={form.date}
                  onChange={(event) =>
                    setForm({ ...form, date: event.target.value })
                  }
                  className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
                />
              </div>

              <div className="col-span-2">
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Descrição e justificação *
                </label>
                <textarea
                  required
                  rows={4}
                  value={form.description}
                  onChange={(event) =>
                    setForm({ ...form, description: event.target.value })
                  }
                  placeholder="Descreve a medida aplicada e o motivo..."
                  className="w-full resize-none rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Responsável pelo registo *
                </label>
                <input
                  required
                  value={form.responsible}
                  onChange={(event) =>
                    setForm({ ...form, responsible: event.target.value })
                  }
                  className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Estado inicial
                </label>
                <select
                  value={form.status}
                  onChange={(event) =>
                    setForm({
                      ...form,
                      status: event.target.value as MeasureStatus,
                    })
                  }
                  className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
                >
                  <option value="Em acompanhamento">
                    Em acompanhamento
                  </option>
                  <option value="Concluída">Concluída</option>
                </select>
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-3 border-t border-slate-100 pt-5">
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-800"
              >
                Guardar medida
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Modal de consulta */}
      {selectedMeasure && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4">
          <div className="w-full max-w-lg rounded-xl bg-white p-6 shadow-xl">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-800">
                Detalhes da medida
              </h2>
              <button
                onClick={() => setSelectedMeasure(null)}
                className="text-slate-400 hover:text-slate-700"
              >
                <X size={21} />
              </button>
            </div>

            <div className="space-y-4 text-sm">
              <div className="flex justify-between gap-4 border-b pb-3">
                <span className="text-slate-500">Aluno</span>
                <strong>{selectedMeasure.student}</strong>
              </div>
              <div className="flex justify-between gap-4 border-b pb-3">
                <span className="text-slate-500">Turma</span>
                <strong>{selectedMeasure.className}</strong>
              </div>
              <div className="flex justify-between gap-4 border-b pb-3">
                <span className="text-slate-500">Ocorrência</span>
                <strong>{selectedMeasure.occurrence}</strong>
              </div>
              <div className="flex justify-between gap-4 border-b pb-3">
                <span className="text-slate-500">Tipo de medida</span>
                <strong>{selectedMeasure.type}</strong>
              </div>
              <div className="border-b pb-3">
                <p className="mb-2 text-slate-500">Descrição</p>
                <p className="text-slate-800">{selectedMeasure.description}</p>
              </div>
              <div className="flex justify-between gap-4 border-b pb-3">
                <span className="text-slate-500">Data</span>
                <strong>
                  {new Date(`${selectedMeasure.date}T00:00:00`).toLocaleDateString("pt-PT")}
                </strong>
              </div>
              <div className="flex justify-between gap-4 border-b pb-3">
                <span className="text-slate-500">Responsável</span>
                <strong>{selectedMeasure.responsible}</strong>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="text-slate-500">Estado</span>
                <span
                  className={`rounded-full px-3 py-1 text-xs font-medium ${statusStyles[selectedMeasure.status]}`}
                >
                  {selectedMeasure.status}
                </span>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap justify-end gap-2 border-t border-slate-100 pt-5">
              {selectedMeasure.status === "Em acompanhamento" && (
                <button
                  onClick={() =>
                    updateStatus(selectedMeasure.id, "Concluída")
                  }
                  className="rounded-lg bg-green-700 px-4 py-2.5 text-sm font-medium text-white hover:bg-green-800"
                >
                  Marcar como concluída
                </button>
              )}
              <button
                onClick={() => setSelectedMeasure(null)}
                className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50"
              >
                Fechar
              </button>
            </div>
          </div>
        </div>
      )}

      <p className="text-xs text-slate-400">
        Dados demonstrativos. Os registos serão persistidos na base de dados
        numa fase posterior.
      </p>
    </div>
  );
}
