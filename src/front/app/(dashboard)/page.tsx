"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  ClipboardCheck,
  ClipboardList,
  GraduationCap,
  Plus,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Empty,
  IconTile,
  MeasureBadge,
  PageHeading,
  Panel,
  PanelHeading,
  QuickLink,
} from "@/components/caderneta/ui";
import { formatDate, recent, useCaderneta } from "@/lib/caderneta";
import { routes } from "@/lib/routes";

/** Resume os dados da Caderneta e oferece atalhos para os fluxos principais. */
export default function Dashboard() {
  const { turmas, alunos, ocorrencias, medidas } = useCaderneta();
  const indicators = [
    { label: "Turmas", value: turmas.length, icon: GraduationCap, href: routes.turmas },
    { label: "Alunos", value: alunos.length, icon: Users, href: routes.alunos },
    { label: "Ocorrências", value: ocorrencias.length, icon: ClipboardList, href: routes.ocorrencias },
    { label: "Medidas registadas", value: medidas.length, icon: ClipboardCheck, href: routes.medidas },
  ];
  const anoLectivo = turmas
    .map((turma) => turma.ano_lectivo)
    .sort()
    .at(-1);

  return (
    <>
      <PageHeading
        title="Visão geral"
        description="Acompanha a actividade escolar e acede aos registos da coordenação."
        action={
          <Button asChild size="lg">
            <Link href={routes.ocorrencias + "?nova=1"}>
              <Plus aria-hidden="true" /> Nova ocorrência
            </Link>
          </Button>
        }
      />

      <section className="relative isolate overflow-hidden rounded-2xl border border-primary/15 bg-accent">
        <Image
          src="/caderneta-editorial.webp"
          alt=""
          fill
          sizes="(min-width: 1024px) 78vw, 100vw"
          className="-z-20 hidden object-cover object-[50%_52%] mix-blend-luminosity sm:block"
          preload
        />
        <div className="absolute inset-0 -z-10 bg-linear-to-r from-accent from-28% via-accent/95 via-44% to-transparent" />
        <div className="flex min-h-[208px] flex-col items-start justify-center px-5 py-7 sm:px-8 sm:py-10">
          {anoLectivo && (
            <p className="mb-3 flex items-center gap-2 text-xs font-semibold text-accent-foreground">
              <CalendarDays className="size-4" aria-hidden="true" /> Ano lectivo {anoLectivo}
            </p>
          )}
          <h2 className="max-w-[15ch] text-[28px] leading-[1.08] font-semibold tracking-[-0.055em] text-foreground sm:text-[40px]">
            Olá, coordenadora.
          </h2>
          <p className="mt-3 max-w-[33ch] text-sm leading-relaxed text-accent-foreground">
            Consulta as últimas ocorrências e dá seguimento aos registos do turno.
          </p>
        </div>
      </section>

      <section
        aria-label="Indicadores da Caderneta"
        className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4"
      >
        {indicators.map(({ label, value, icon, href }) => (
          <Link
            key={href}
            href={href}
            className="group rounded-xl border bg-background p-4 hover:border-primary/40 sm:p-5"
          >
            <div className="mb-4 flex items-start justify-between gap-2">
              <IconTile icon={icon} accent />
              <ArrowRight
                className="mt-1.5 hidden size-4 text-muted-foreground group-hover:text-primary sm:block"
                aria-hidden="true"
              />
            </div>
            <p className="text-[28px] leading-none font-semibold tracking-[-0.06em] tabular-nums">
              {value}
            </p>
            <p className="mt-2 text-sm font-medium text-muted-foreground">{label}</p>
          </Link>
        ))}
      </section>

      <div className="grid min-w-0 items-start gap-5 xl:grid-cols-[minmax(0,1.8fr)_minmax(300px,1fr)]">
        <Panel>
          <PanelHeading
            title="Ocorrências recentes"
            description="Últimos registos da coordenação"
            action={
              <Button asChild variant="ghost" size="sm" className="text-accent-foreground">
                <Link href={routes.ocorrencias}>
                  Ver todas <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
            }
          />
          {ocorrencias.length ? (
            <ul className="divide-y border-t">
              {recent(ocorrencias)
                .slice(0, 4)
                .map((ocorrencia) => (
                  <li key={ocorrencia.id}>
                    <Link
                      href={routes.ocorrencias + "?id=" + ocorrencia.id}
                      className="flex items-center gap-3 px-5 py-3 outline-offset-[-3px] hover:bg-muted sm:px-6"
                    >
                      <IconTile icon={ClipboardList} />
                      <div className="min-w-0 grow">
                        <p className="text-sm font-semibold">{ocorrencia.titulo}</p>
                        <p className="mt-1 text-xs text-muted-foreground">
                          {ocorrencia.local} · {formatDate(ocorrencia.ocorrida_em)}
                        </p>
                      </div>
                      <span className="hidden sm:inline">
                        <MeasureBadge
                          count={
                            medidas.filter((medida) => medida.ocorrencia_id === ocorrencia.id).length
                          }
                        />
                      </span>
                      <ArrowRight className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
            </ul>
          ) : (
            <Empty
              icon={ClipboardList}
              title="Sem ocorrências"
              description="Os novos registos aparecem aqui."
            />
          )}
        </Panel>

        <Panel>
          <PanelHeading title="Acesso rápido" />
          <div className="grid gap-2 px-5 pb-5 sm:px-6">
            <QuickLink
              href={routes.alunos + "?novo=1"}
              icon={Users}
              title="Cadastrar aluno"
              description="Criar ficha e associar uma turma"
            />
            <QuickLink
              href={routes.medidas}
              icon={ClipboardCheck}
              title="Registar medida"
              description="Documentar uma decisão individual"
            />
            <QuickLink
              href={routes.historico}
              icon={BookOpen}
              title="Consultar histórico"
              description="Ver ocorrências e medidas de um aluno"
            />
          </div>
        </Panel>
      </div>
    </>
  );
}
