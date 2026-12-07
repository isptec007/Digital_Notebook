
import {
  GraduationCap,
  Users,
  ClipboardList,
  AlertCircle,
  Clock3,
  CheckCircle2,
} from "lucide-react";

const indicators = [
  {
    title: "Turmas acompanhadas",
    value: "12",
    description: "Turmas sob coordenação",
    icon: GraduationCap,
  },
  {
    title: "Alunos registados",
    value: "348",
    description: "Total de alunos",
    icon: Users,
  },
  {
    title: "Ocorrências registadas",
    value: "24",
    description: "Neste período",
    icon: ClipboardList,
  },
  {
    title: "Ocorrências pendentes",
    value: "05",
    description: "Aguardam acompanhamento",
    icon: AlertCircle,
  },
];

const activities = [
  {
    title: "Ocorrência registada",
    description: "Turma 10.ª A · João Manuel",
    time: "Hoje, 10:35",
    status: "Pendente",
  },
  {
    title: "Medida disciplinar aplicada",
    description: "Turma 11.ª B · Carlos António",
    time: "Hoje, 09:20",
    status: "Concluída",
  },
  {
    title: "Relatório de turma actualizado",
    description: "Turma 12.ª C",
    time: "Ontem, 15:40",
    status: "Concluída",
  },
];

export default function Dashboard() {
  return (
    <>
      <section className="mb-8">
        <h2 className="text-2xl font-bold tracking-tight">
          Bom dia, Coordenador
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Aqui está o resumo da actividade escolar.
        </p>
      </section>

      <section className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {indicators.map((item) => {
          const Icon = item.icon;

          return (
            <article
              key={item.title}
              className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="mb-4 flex items-center justify-between">
                <p className="text-sm font-medium text-slate-500">
                  {item.title}
                </p>
                <div className="rounded-lg bg-blue-50 p-2 text-blue-600">
                  <Icon size={19} />
                </div>
              </div>

              <p className="text-3xl font-bold">{item.value}</p>
              <p className="mt-2 text-xs text-slate-400">
                {item.description}
              </p>
            </article>
          );
        })}
      </section>

      <section className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white xl:col-span-2">
          <div className="border-b border-slate-100 p-5">
            <h3 className="font-semibold">Actividade recente</h3>
            <p className="mt-1 text-xs text-slate-500">
              Últimas actualizações da plataforma
            </p>
          </div>

          <div className="divide-y divide-slate-100">
            {activities.map((activity) => (
              <div
                key={activity.title}
                className="flex flex-col justify-between gap-3 p-5 sm:flex-row sm:items-center"
              >
                <div className="flex items-start gap-3">
                  <div className="mt-1 rounded-full bg-slate-100 p-2 text-slate-500">
                    <Clock3 size={17} />
                  </div>

                  <div>
                    <p className="text-sm font-semibold">
                      {activity.title}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      {activity.description}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      {activity.time}
                    </p>
                  </div>
                </div>

                <span className={`w-fit rounded-full px-3 py-1 text-xs font-medium ${
                  activity.status === "Pendente"
                    ? "bg-amber-50 text-amber-700"
                    : "bg-green-50 text-green-700"
                }`}>
                  {activity.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h3 className="font-semibold">Acompanhamento</h3>
          <p className="mt-1 text-xs text-slate-500">
            Estado das ocorrências
          </p>

          <div className="mt-6 space-y-5">
            <div>
              <div className="mb-2 flex justify-between text-sm">
                <span className="text-slate-600">Concluídas</span>
                <span className="font-semibold">19</span>
              </div>
              <div className="h-2 rounded-full bg-slate-100">
                <div className="h-full w-[79%] rounded-full bg-blue-600" />
              </div>
            </div>

            <div>
              <div className="mb-2 flex justify-between text-sm">
                <span className="text-slate-600">Pendentes</span>
                <span className="font-semibold">05</span>
              </div>
              <div className="h-2 rounded-full bg-slate-100">
                <div className="h-full w-[21%] rounded-full bg-amber-500" />
              </div>
            </div>
          </div>

          <div className="mt-8 rounded-lg bg-blue-50 p-4">
            <div className="flex items-center gap-2 text-blue-700">
              <CheckCircle2 size={18} />
              <span className="text-sm font-semibold">
                Acompanhamento activo
              </span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-blue-700/80">
              Existem 5 ocorrências que necessitam de acompanhamento.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
