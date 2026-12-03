import Link from "next/link";

import {
    LayoutDashboard,
    Users,
    GraduationCap,
    ClipboardList,
    FileText,
    Settings,
    Bell,
    Search,
    ArrowUpRight,
    Clock3,
    AlertCircle,
    CheckCircle2,
    CalendarDays,
} from "lucide-react";

const menuItems = [
    { label: "Dashboard", href: "/", icon: LayoutDashboard },    
    { label: "Gestão de Turmas", href:"/gestao-de-turmas", icon: GraduationCap },
    { label: "Gestão de Alunos", href:"/gestao-de-alunos", icon: Users },
    {
        label: "Ocorrências Escolares",
        href: "/gestao-de-ocorrencias-escolares",
        icon: ClipboardList,
    },
    { 
        label: "Relatórios e fecho", 
        href: "/relatorios-e-fecho-de-turma", 
        icon: FileText 
    },
];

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

const recentActivities = [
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

export default function Home() {
    return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#1E293B]">

      {/* Menu lateral */}
      <aside className="fixed inset-y-0 left-0 z-20 hidden w-64 border-r border-slate-200 bg-white lg:flex lg:flex-col">

        <div className="flex h-20 items-center gap-3 border-b border-slate-100 px-6">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1E3A8A] text-lg font-bold text-white">
            L
          </div>
          <div>
            <h1 className="text-xl font-bold">Lukaya</h1>
            <p className="text-xs text-slate-500">Gestão escolar</p>
          </div>
        </div>

        <div className="px-4 py-6">
          <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
            Menu principal
          </p>

          <nav className="space-y-1">
            {menuItems.map((item, index) => {
              const Icon = item.icon;
              const active = index === 0;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium transition ${
                    active
                      ? "bg-blue-50 text-[#2563EB]"
                      : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                  }`}
                >
                  <Icon size={19} />
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="mt-auto border-t border-slate-100 p-4">
          <Link
            href="/about"
            className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm text-slate-600 hover:bg-slate-50"
          >
            <Settings size={19} />
            Definições
          </Link>
        </div>
      </aside>

      {/* Área principal */}
      <div className="lg:ml-64">

        {/* Cabeçalho */}
        <header className="flex h-20 items-center justify-between border-b border-slate-200 bg-white px-5 sm:px-8">

          <div className="hidden items-center gap-2 text-sm text-slate-400 sm:flex">
            <LayoutDashboard size={17} />
            <span>/</span>
            <span className="font-medium text-slate-700">Dashboard</span>
          </div>

          <div className="flex flex-1 items-center justify-end gap-4">
            <button
              type="button"
              aria-label="Pesquisar"
              className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
            >
              <Search size={20} />
            </button>

            <button
              type="button"
              aria-label="Notificações"
              className="relative rounded-lg p-2 text-slate-500 hover:bg-slate-100"
            >
              <Bell size={20} />
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500" />
            </button>

            <div className="flex items-center gap-3 border-l border-slate-200 pl-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 text-sm font-semibold text-blue-700">
                CT
              </div>
              <div className="hidden sm:block">
                <p className="text-sm font-semibold">Coordenador</p>
                <p className="text-xs text-slate-500">Administrador</p>
              </div>
            </div>
          </div>
        </header>

        {/* Conteúdo */}
        <main className="p-5 sm:p-8">

          {/* Título */}
          <section className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-2xl font-bold tracking-tight">
                Bom dia, Coordenador
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Aqui está o resumo da actividade escolar.
              </p>
            </div>

            <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-600">
              <CalendarDays size={17} />
              03 de Dezembro de 2026
            </div>
          </section>

          {/* Indicadores */}
          <section className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {indicators.map((indicator) => {
              const Icon = indicator.icon;

              return (
                <article
                  key={indicator.title}
                  className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
                >
                  <div className="mb-4 flex items-center justify-between">
                    <p className="text-sm font-medium text-slate-500">
                      {indicator.title}
                    </p>
                    <div className="rounded-lg bg-blue-50 p-2 text-blue-600">
                      <Icon size={19} />
                    </div>
                  </div>

                  <p className="text-3xl font-bold tracking-tight">
                    {indicator.value}
                  </p>

                  <p className="mt-2 text-xs text-slate-400">
                    {indicator.description}
                  </p>
                </article>
              );
            })}
          </section>

          {/* Actividade recente */}
          <section className="grid grid-cols-1 gap-6 xl:grid-cols-3">

            <div className="rounded-xl border border-slate-200 bg-white xl:col-span-2">
              <div className="flex items-center justify-between border-b border-slate-100 p-5">
                <div>
                  <h3 className="font-semibold">Actividade recente</h3>
                  <p className="mt-1 text-xs text-slate-500">
                    Últimas actualizações da plataforma
                  </p>
                </div>

                <Link
                  href="/gestao-de-ocorrencias-escolares"
                  className="flex items-center gap-1 text-sm font-medium text-blue-600 hover:text-blue-700"
                >
                  Ver todas
                  <ArrowUpRight size={16} />
                </Link>
              </div>

              <div className="divide-y divide-slate-100">
                {recentActivities.map((activity) => (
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

                    <span
                      className={`w-fit rounded-full px-3 py-1 text-xs font-medium ${
                        activity.status === "Pendente"
                          ? "bg-amber-50 text-amber-700"
                          : "bg-green-50 text-green-700"
                      }`}
                    >
                      {activity.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Resumo de acompanhamento */}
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
                  <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                    <div className="h-full w-[79%] rounded-full bg-blue-600" />
                  </div>
                </div>

                <div>
                  <div className="mb-2 flex justify-between text-sm">
                    <span className="text-slate-600">Pendentes</span>
                    <span className="font-semibold">05</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-slate-100">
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
        </main>
      </div>
    </div>
  );

}