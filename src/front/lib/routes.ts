import {
  BookOpen,
  ClipboardCheck,
  ClipboardList,
  GraduationCap,
  LayoutDashboard,
  Users,
} from "lucide-react";

export const routes = {
  inicio: "/",
  painel: "/painel",
  turmas: "/gestao-de-turmas",
  alunos: "/gestao-de-alunos",
  ocorrencias: "/gestao-de-ocorrencias-escolares",
  medidas: "/registo-de-medidas",
  historico: "/historico-do-aluno",
  login: "/auth/login",
  signup: "/auth/signup",
};

export const navItems = [
  { title: "Visão geral", href: routes.painel, icon: LayoutDashboard },
  { title: "Turmas", href: routes.turmas, icon: GraduationCap },
  { title: "Alunos", href: routes.alunos, icon: Users },
  { title: "Ocorrências", href: routes.ocorrencias, icon: ClipboardList },
  { title: "Medidas", href: routes.medidas, icon: ClipboardCheck },
  { title: "Histórico do aluno", href: routes.historico, icon: BookOpen },
];
