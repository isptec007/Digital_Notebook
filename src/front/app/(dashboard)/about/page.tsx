"use client";

import Link from "next/link";
import { PageHeading, Panel, PanelHeading, QuickLink } from "@/components/caderneta/ui";
import { Button } from "@/components/ui/button";
import { BookOpen, ClipboardList, GraduationCap } from "lucide-react";
import { routes } from "@/lib/routes";

/** Explica os percursos principais e onde ficam os dados de demonstração. */
export default function Ajuda() {
  return (
    <>
      <PageHeading
        title="Ajuda"
        description="Encontra o percurso para as tarefas mais frequentes da coordenação."
      />
      <Panel>
        <PanelHeading title="Como começar" />
        <div className="grid gap-3 px-5 pb-5 sm:px-6">
          <QuickLink
            href={routes.turmas}
            icon={GraduationCap}
            title="Organizar turmas e alunos"
            description="Cadastra a turma antes de associar os alunos. Na ficha do aluno podes mudar a turma actual."
          />
          <QuickLink
            href={routes.ocorrencias}
            icon={ClipboardList}
            title="Documentar uma ocorrência"
            description="Regista o facto e os alunos envolvidos. Abre os detalhes para associar medidas individuais."
          />
          <QuickLink
            href={routes.historico}
            icon={BookOpen}
            title="Consultar um aluno"
            description="Pesquisa por nome ou número de processo para ver as ocorrências e as medidas desse aluno."
          />
        </div>
      </Panel>
      <Panel>
        <PanelHeading
          title="Modo demonstração"
          description="Os registos são fictícios. As alterações ficam guardadas neste navegador."
        />
        <div className="px-5 pb-5 sm:px-6">
          <Button asChild variant="outline">
            <Link href={routes.login}>Abrir o login</Link>
          </Button>
        </div>
      </Panel>
    </>
  );
}
