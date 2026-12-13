import Image from "next/image";
import type { ReactNode } from "react";
import { Brand } from "./brand";

/** Partilha a identidade e a estrutura das páginas públicas de autenticação. */
export function AuthLayout({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <main className="mx-auto grid min-h-dvh max-w-[1500px] items-stretch lg:grid-cols-[1.05fr_1fr] lg:p-5">
      <div className="relative isolate hidden min-h-[calc(100dvh-2.5rem)] flex-col justify-end overflow-hidden rounded-2xl bg-primary p-10 lg:flex xl:p-14">
        <Image
          src="/caderneta-editorial.webp"
          alt=""
          fill
          preload
          sizes="55vw"
          className="-z-20 object-cover object-[68%_50%] mix-blend-luminosity"
        />
        <div className="absolute inset-0 -z-10 bg-linear-to-t from-accent-foreground from-18% via-primary/20 via-58% to-transparent" />
        <div className="max-w-sm text-white">
          <p className="text-4xl leading-tight font-semibold tracking-[-0.05em] xl:text-5xl">
            Caderneta Digital
          </p>
          <p className="mt-4 max-w-[34ch] leading-relaxed text-white/90">
            Turmas, alunos e ocorrências num só espaço de trabalho.
          </p>
        </div>
      </div>
      <div className="flex min-w-0 flex-col px-5 py-7 sm:px-10 lg:px-14 lg:pt-12">
        <Brand />
        <div className="mx-auto flex w-full max-w-[420px] grow flex-col justify-center py-10">
          <h1 className="text-[32px] leading-tight font-semibold tracking-[-0.05em]">{title}</h1>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</p>
          {children}
        </div>
      </div>
    </main>
  );
}
