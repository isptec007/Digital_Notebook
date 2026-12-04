
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  GraduationCap,
  ClipboardList,
  FileText,
  Settings,
  Bell,
  ClipboardCheck,
  History,
} from "lucide-react";

const menuItems = [
  { label: "Dashboard", href: "/", icon: LayoutDashboard },
  { label: "Gestão de turmas", href: "/gestao-de-turmas", icon: GraduationCap },
  { label: "Gestão de alunos", href: "/gestao-de-alunos", icon: Users },
  {
    label: "Ocorrências escolares",
    href: "/gestao-de-ocorrencias-escolares",
    icon: ClipboardList,
  },
  {
    label: "Registo de medidas",
    href: "/registo-de-medidas",
    icon: ClipboardCheck,
  },
  {
    label: "Histórico do aluno",
    href: "/historico-do-aluno",
    icon: History,
  },
  {
    label: "Relatórios e fecho",
    href: "/relatorios-e-fecho-de-turma",
    icon: FileText,
  },
];

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#1E293B]">

      {/* Sidebar */}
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
            {menuItems.map((item) => {
              const Icon = item.icon;
              const active = pathname === item.href;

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

      {/* Conteúdo da aplicação */}
      <div className="lg:ml-64">

        {/* Header */}
        <header className="flex h-20 items-center justify-end border-b border-slate-200 bg-white px-5 sm:px-8">
          <div className="flex items-center gap-4">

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

        {/* Conteúdo de cada página */}
        <main className="p-5 sm:p-8">
          {children}
        </main>

      </div>
    </div>
  );
}
