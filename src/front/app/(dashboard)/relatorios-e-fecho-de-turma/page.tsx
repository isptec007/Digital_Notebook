
"use client";

import { useState } from "react";
import {
  FileText,
  Users,
  ClipboardList,
  AlertCircle,
  CheckCircle2,
  Clock,
  Download,
  Eye,
  LockKeyhole,
  Search,
} from "lucide-react";

type ClassReport = {
  id: number;
  name: string;
  students: number;
  occurrences: number;
  pending: number;
  measures: number;
  status: "Concluído" | "Pendente" | "Em análise";
};

const initialReports: ClassReport[] = [
  {
    id: 1,
    name: "10.ª A",
    students: 32,
    occurrences: 8,
    pending: 0,
    measures: 6,
    status: "Concluído",
  },
  {
    id: 2,
    name: "10.ª B",
    students: 29,
    occurrences: 5,
    pending: 2,
    measures: 3,
    status: "Pendente",
  },
  {
    id: 3,
    name: "11.ª A",
    students: 35,
    occurrences: 7,
    pending: 1,
    measures: 5,
    status: "Em análise",
  },
  {
    id: 4,
    name: "11.ª B",
    students: 30,
    occurrences: 4,
    pending: 0,
    measures: 4,
    status: "Concluído",
  },
];

export default function ReportsPage() {
  const [schoolYear, setSchoolYear] = useState("2026/2027");
  const [selectedClass, setSelectedClass] = useState("Todas");
  const [period, setPeriod] = useState("1.º Trimestre");
  const [reports, setReports] = useState(initialReports);
  const [selectedReport, setSelectedReport] =
    useState<ClassReport | null>(null);

  const filteredReports = reports.filter((report) => {
    return (
      selectedClass === "Todas" ||
      report.name === selectedClass
    );
  });

  const totalStudents = filteredReports.reduce(
    (total, report) => total + report.students,
    0
  );

  const totalOccurrences = filteredReports.reduce(
    (total, report) => total + report.occurrences,
    0
  );

  const totalPending = filteredReports.reduce(
    (total, report) => total + report.pending,
    0
  );

  const totalMeasures = filteredReports.reduce(
    (total, report) => total + report.measures,
    0
  );

  function handleCloseClass(id: number) {
    const report = reports.find((item) => item.id === id);

    if (!report) return;

    if (report.pending > 0) {
      alert(
        "Não é possível fechar esta turma. Existem ocorrências pendentes."
      );
      return;
    }

    const confirmed = window.confirm(
      `Pretende iniciar o fecho da turma ${report.name}?`
    );

    if (!confirmed) return;

    setReports((currentReports) =>
      currentReports.map((item) =>
        item.id === id
          ? { ...item, status: "Concluído" }
          : item
      )
    );
  }

  const statusStyles = {
    Concluído: "bg-green-50 text-green-700",
    Pendente: "bg-red-50 text-red-700",
    "Em análise": "bg-amber-50 text-amber-700",
  };

  return (
    <div className="space-y-7">
      {/* Cabeçalho */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">
            Relatórios e Fecho de Turma
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Consulta os indicadores e acompanha o processo de
            encerramento das turmas.
          </p>
        </div>

        <button
          onClick={() => alert("Pré-visualização do relatório em desenvolvimento.")}
          className="flex items-center gap-2 rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-800"
        >
          <FileText size={17} />
          Pré-visualizar relatório
        </button>
      </div>

      {/* Filtros */}
      <div className="rounded-xl border border-slate-200 bg-white p-5">
        <div className="mb-4 flex items-center gap-2">
          <Search size={18} className="text-slate-500" />
          <h2 className="font-semibold text-slate-800">
            Filtros do relatório
          </h2>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div>
            <label className="mb-2 block text-sm text-slate-600">
              Ano lectivo
            </label>
            <select
              value={schoolYear}
              onChange={(e) => setSchoolYear(e.target.value)}
              className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
            >
              <option>2026/2027</option>
              <option>2025/2026</option>
              <option>2024/2025</option>
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm text-slate-600">
              Turma
            </label>
            <select
              value={selectedClass}
              onChange={(e) => setSelectedClass(e.target.value)}
              className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
            >
              <option>Todas</option>
              {reports.map((report) => (
                <option key={report.id}>{report.name}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm text-slate-600">
              Período
            </label>
            <select
              value={period}
              onChange={(e) => setPeriod(e.target.value)}
              className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
            >
              <option>1.º Trimestre</option>
              <option>2.º Trimestre</option>
              <option>3.º Trimestre</option>
              <option>Ano completo</option>
            </select>
          </div>
        </div>
      </div>

      {/* Indicadores */}
      <div className="grid grid-cols-4 gap-4">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-500">Total de alunos</p>
            <Users className="text-blue-600" size={20} />
          </div>
          <p className="mt-3 text-2xl font-bold text-slate-800">
            {totalStudents}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-500">Ocorrências</p>
            <ClipboardList className="text-purple-600" size={20} />
          </div>
          <p className="mt-3 text-2xl font-bold text-slate-800">
            {totalOccurrences}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-500">Pendentes</p>
            <AlertCircle className="text-red-500" size={20} />
          </div>
          <p className="mt-3 text-2xl font-bold text-slate-800">
            {totalPending}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-500">Medidas aplicadas</p>
            <CheckCircle2 className="text-green-600" size={20} />
          </div>
          <p className="mt-3 text-2xl font-bold text-slate-800">
            {totalMeasures}
          </p>
        </div>
      </div>

      {/* Resumo das turmas */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="flex items-center justify-between border-b border-slate-200 p-5">
          <div>
            <h2 className="font-semibold text-slate-800">
              Resumo das turmas
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Ano lectivo {schoolYear} · {period}
            </p>
          </div>
        </div>

        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 text-slate-500">
            <tr>
              <th className="px-5 py-3 font-medium">Turma</th>
              <th className="px-5 py-3 font-medium">Alunos</th>
              <th className="px-5 py-3 font-medium">Ocorrências</th>
              <th className="px-5 py-3 font-medium">Pendentes</th>
              <th className="px-5 py-3 font-medium">Medidas</th>
              <th className="px-5 py-3 font-medium">Estado</th>
              <th className="px-5 py-3 font-medium">Acção</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {filteredReports.map((report) => (
              <tr key={report.id} className="hover:bg-slate-50">
                <td className="px-5 py-4 font-medium text-slate-800">
                  {report.name}
                </td>
                <td className="px-5 py-4 text-slate-600">
                  {report.students}
                </td>
                <td className="px-5 py-4 text-slate-600">
                  {report.occurrences}
                </td>
                <td className="px-5 py-4 text-slate-600">
                  {report.pending}
                </td>
                <td className="px-5 py-4 text-slate-600">
                  {report.measures}
                </td>
                <td className="px-5 py-4">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-medium ${statusStyles[report.status]}`}
                  >
                    {report.status}
                  </span>
                </td>
                <td className="px-5 py-4">
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setSelectedReport(report)}
                      title="Consultar relatório"
                      className="text-slate-500 hover:text-blue-700"
                    >
                      <Eye size={18} />
                    </button>

                    <button
                      onClick={() => handleCloseClass(report.id)}
                      title="Iniciar fecho"
                      disabled={report.status === "Concluído"}
                      className="text-slate-500 hover:text-blue-700 disabled:cursor-not-allowed disabled:opacity-30"
                    >
                      <LockKeyhole size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}

            {filteredReports.length === 0 && (
              <tr>
                <td
                  colSpan={7}
                  className="px-5 py-10 text-center text-slate-500"
                >
                  Não existem dados para esta turma.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Estado geral do fecho */}
      <div className="rounded-xl border border-slate-200 bg-white p-5">
        <div className="mb-4 flex items-center gap-2">
          <Clock size={19} className="text-blue-600" />
          <h2 className="font-semibold text-slate-800">
            Acompanhamento do fecho de turma
          </h2>
        </div>

        <p className="text-sm text-slate-500">
          O fecho deve ser realizado depois de todas as ocorrências
          estarem devidamente acompanhadas.
        </p>

        <div className="mt-5 flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-slate-700">
              Turmas com fecho concluído
            </p>
            <p className="mt-1 text-sm text-slate-500">
              {reports.filter((r) => r.status === "Concluído").length} de{" "}
              {reports.length} turmas
            </p>
          </div>

          <div className="h-2 w-48 overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-blue-600"
              style={{
                width: `${
                  (reports.filter((r) => r.status === "Concluído").length /
                    reports.length) *
                  100
                }%`,
              }}
            />
          </div>
        </div>
      </div>

      {/* Modal de consulta */}
      {selectedReport && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4">
          <div className="w-full max-w-lg rounded-xl bg-white p-6 shadow-xl">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-800">
                Relatório da turma {selectedReport.name}
              </h2>
              <button
                onClick={() => setSelectedReport(null)}
                className="text-slate-400 hover:text-slate-700"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4">
              <div className="flex justify-between border-b pb-3 text-sm">
                <span className="text-slate-500">Total de alunos</span>
                <strong>{selectedReport.students}</strong>
              </div>
              <div className="flex justify-between border-b pb-3 text-sm">
                <span className="text-slate-500">Ocorrências registadas</span>
                <strong>{selectedReport.occurrences}</strong>
              </div>
              <div className="flex justify-between border-b pb-3 text-sm">
                <span className="text-slate-500">Ocorrências pendentes</span>
                <strong>{selectedReport.pending}</strong>
              </div>
              <div className="flex justify-between border-b pb-3 text-sm">
                <span className="text-slate-500">Medidas aplicadas</span>
                <strong>{selectedReport.measures}</strong>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Estado do fecho</span>
                <strong>{selectedReport.status}</strong>
              </div>
            </div>

            <button
              onClick={() => setSelectedReport(null)}
              className="mt-6 w-full rounded-lg bg-blue-700 py-2.5 text-sm font-medium text-white hover:bg-blue-800"
            >
              Fechar
            </button>
          </div>
        </div>
      )}

      <p className="text-xs text-slate-400">
        Nota: os dados apresentados são demonstrativos e serão ligados à
        base de dados numa fase posterior.
      </p>
    </div>
  );
}
