import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  BookOpen,
  ClipboardCheck,
  ClipboardList,
  GraduationCap,
} from "lucide-react";
import { Brand } from "@/components/caderneta/brand";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { routes } from "@/lib/routes";

export const metadata: Metadata = {
  title: "A Caderneta Digital do coordenador",
  description:
    "Organiza turmas, regista ocorrências e consulta o histórico de cada aluno na Caderneta Digital Lukaya.",
};

const features = [
  {
    title: "Turmas e alunos",
    description: "Organiza as turmas e encontra cada aluno pelo nome ou número de processo.",
    icon: GraduationCap,
  },
  {
    title: "Ocorrências escolares",
    description: "Regista o que aconteceu e identifica os alunos envolvidos.",
    icon: ClipboardList,
  },
  {
    title: "Medidas individuais",
    description: "Associa cada medida ao aluno e à ocorrência correspondente.",
    icon: ClipboardCheck,
  },
  {
    title: "Histórico do aluno",
    description: "Consulta os registos anteriores, incluindo a turma à data do facto.",
    icon: BookOpen,
  },
];

/** Apresenta a Caderneta e encaminha os visitantes para inscrição ou login. */
export default function LandingPage() {
  return (
    <div className="bg-background">
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:rounded-md focus:bg-background focus:p-3"
      >
        Saltar para o conteúdo
      </a>
      <header className="border-b">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-5 py-4 sm:px-8">
          <Brand />
          <nav
            aria-label="Navegação principal"
            className="hidden items-center gap-7 text-sm font-medium text-muted-foreground md:flex"
          >
            <a href="#funcionalidades" className="rounded-sm hover:text-primary">
              Funcionalidades
            </a>
            <a href="#como-funciona" className="rounded-sm hover:text-primary">
              Como funciona
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <Button variant="ghost" asChild className="px-2.5 sm:px-4">
              <Link href={routes.login}>Entrar</Link>
            </Button>
            <Button asChild className="hidden px-3 sm:inline-flex sm:px-4">
              <Link href={routes.signup}>
                Criar conta <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>
      </header>

      <main id="conteudo" tabIndex={-1}>
        <section
          aria-labelledby="landing-titulo"
          className="mx-auto grid max-w-7xl items-center gap-9 px-5 py-10 sm:px-8 sm:py-14 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14 lg:py-16"
        >
          <div className="max-w-xl">
            <p className="mb-5 flex items-center gap-3 text-xs font-semibold tracking-[0.14em] text-primary uppercase">
              <span className="h-px w-7 bg-primary" aria-hidden="true" /> Coordenação escolar
            </p>
            <h1
              id="landing-titulo"
              className="text-[clamp(2.55rem,5vw,4.5rem)] leading-[1.04] font-semibold tracking-[-0.06em] text-balance"
            >
              Organiza o turno. <span className="text-primary">Acompanha cada aluno.</span>
            </h1>
            <p className="mt-5 max-w-[42ch] text-base leading-relaxed text-muted-foreground sm:text-lg">
              Regista ocorrências, documenta medidas e consulta o histórico dos alunos numa caderneta
              digital feita para a coordenação.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button asChild size="lg">
                <Link href={routes.signup}>
                  Criar conta <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <a href="#funcionalidades">
                  Ver funcionalidades <ArrowDown aria-hidden="true" />
                </a>
              </Button>
            </div>
          </div>

          <div className="relative isolate">
            <div
              aria-hidden="true"
              className="absolute -top-2 -right-2 -z-10 h-2/3 w-2/3 rounded-[32px] bg-accent sm:-top-3 sm:-right-3"
            />
            <div className="relative aspect-[5/4] overflow-hidden rounded-tl-xl rounded-tr-2xl rounded-br-xl rounded-bl-[54px] bg-accent sm:rounded-bl-[86px]">
              <Image
                src="/equipa-coordenacao.webp"
                alt="Dois coordenadores revêem um registo numa caderneta na escola."
                fill
                preload
                sizes="(min-width: 1280px) 610px, (min-width: 1024px) 50vw, 95vw"
                className="object-cover object-[55%_48%]"
              />
            </div>
          </div>
        </section>

        <section
          id="funcionalidades"
          aria-labelledby="features-titulo"
          className="scroll-mt-4 border-y bg-workspace"
        >
          <div className="mx-auto grid max-w-7xl gap-7 px-5 py-12 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14 lg:py-16">
            <div className="max-w-[380px]">
              <h2
                id="features-titulo"
                className="text-[clamp(1.9rem,3.5vw,2.65rem)] leading-tight font-semibold tracking-[-0.045em] text-balance"
              >
                O essencial da coordenação
              </h2>
              <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                Da organização das turmas à consulta das decisões, cada registo fica ligado ao aluno
                certo.
              </p>
            </div>
            <ul className="grid gap-3 sm:grid-cols-2 sm:gap-4">
              {features.map(({ title, description, icon: Icon }) => (
                <li key={title}>
                  <Card className="h-full gap-0 p-5 shadow-none">
                    <div className="mb-3 grid size-10 place-items-center rounded-lg bg-accent text-accent-foreground">
                      <Icon className="size-[18px]" aria-hidden="true" />
                    </div>
                    <h3 className="font-semibold tracking-tight">{title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{description}</p>
                  </Card>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section
          id="como-funciona"
          aria-labelledby="percurso-titulo"
          className="mx-auto grid max-w-7xl scroll-mt-4 items-center gap-8 px-5 py-12 sm:px-8 lg:grid-cols-2 lg:gap-14 lg:py-16"
        >
          <div className="relative aspect-[5/3] overflow-hidden rounded-2xl bg-accent">
            <Image
              src="/caderneta-editorial.webp"
              alt=""
              fill
              sizes="(min-width: 1280px) 570px, (min-width: 1024px) 50vw, 95vw"
              className="object-cover object-[68%_48%] mix-blend-luminosity"
            />
          </div>
          <div>
            <h2
              id="percurso-titulo"
              className="text-[clamp(1.9rem,3.5vw,2.65rem)] leading-tight font-semibold tracking-[-0.045em]"
            >
              Da ocorrência ao acompanhamento
            </h2>
            <ol className="mt-5 grid gap-3 text-sm leading-relaxed text-muted-foreground">
              <li className="border-b pb-3">
                <strong className="mr-2 text-foreground">Regista o facto.</strong> Indica a data, o
                local, o que aconteceu e quem esteve envolvido.
              </li>
              <li className="border-b pb-3">
                <strong className="mr-2 text-foreground">Documenta a decisão.</strong> Anota a medida
                aplicada a cada aluno.
              </li>
              <li>
                <strong className="mr-2 text-foreground">Retoma o histórico.</strong> Consulta os
                registos anteriores ao acompanhar um aluno.
              </li>
            </ol>
          </div>
        </section>

        <section aria-labelledby="cta-titulo" className="bg-primary text-primary-foreground">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-6 px-5 py-10 sm:px-8">
            <div>
              <h2 id="cta-titulo" className="text-2xl font-semibold tracking-tight sm:text-3xl">
                Tens um convite da tua instituição?
              </h2>
              <p className="mt-2 text-sm text-primary-foreground/90">
                Cria a tua conta para aceder à área de coordenação.
              </p>
            </div>
            <Button asChild size="lg" variant="secondary">
              <Link href={routes.signup}>
                Criar conta <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </section>
      </main>

      <footer>
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-6 sm:px-8">
          <Brand />
          <Link
            href={routes.login}
            className="rounded-sm text-sm font-medium text-primary underline-offset-4 hover:underline"
          >
            Iniciar sessão
          </Link>
        </div>
      </footer>
    </div>
  );
}
