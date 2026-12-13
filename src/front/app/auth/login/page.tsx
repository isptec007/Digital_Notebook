"use client";

import Image from "next/image";
import { ArrowRight, Eye, EyeOff } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Brand } from "@/components/caderneta/shell";
import { Field, FormError } from "@/components/caderneta/ui";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { api } from "@/lib/api";
import { routes } from "@/lib/routes";

/** Autentica as contas provisionadas no backend. */
export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [visible, setVisible] = useState(false);
  const [error, setError] = useState("");

  const [pending, setPending] = useState(false);

  /** Envia as credenciais e abre a tela solicitada após a sessão ser criada. */
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    setPending(true);
    setError("");
    try {
      await api("/auth/login", {
        method: "POST",
        body: { email: email.trim().toLowerCase(), password },
      });
      const next = new URLSearchParams(window.location.search).get("next") ?? routes.inicio;
      const origin = window.location.origin;
      const target = URL.canParse(next, origin) ? new URL(next, origin) : new URL(routes.inicio, origin);
      const allowed = target.origin === origin && !/^\/(?:auth|api)(?:\/|$)/.test(target.pathname);
      window.location.replace(allowed ? target.pathname + target.search : routes.inicio);
    } catch (error) {
      setError(error instanceof Error ? error.message : "Não foi possível iniciar sessão.");
    } finally {
      setPending(false);
    }
  }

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
          <p className="max-w-[13ch] text-4xl leading-tight font-semibold tracking-[-0.05em] xl:text-5xl">
            Caderneta Digital
          </p>
          <p className="mt-4 max-w-[34ch] text-base leading-relaxed text-white/90">
            Turmas, alunos e ocorrências num só espaço de trabalho.
          </p>
        </div>
      </div>

      <div className="flex min-w-0 flex-col px-5 py-7 sm:px-10 lg:px-14 lg:pt-12">
        <Brand href={routes.login} />
        <div className="mx-auto flex w-full max-w-[420px] grow flex-col justify-center py-10 sm:py-16">
          <h1 className="text-[32px] leading-tight font-semibold tracking-[-0.05em]">Iniciar sessão</h1>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            Acede à área de coordenação da Caderneta Digital.
          </p>
          <form className="mt-8 grid gap-5" onSubmit={submit}>
            <Field id="email" label="E-mail">
              <Input
                id="email"
                type="email"
                autoComplete="username"
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  setError("");
                }}
                placeholder="nome@exemplo.ao"
                required
              />
            </Field>
            <Field id="password" label="Palavra-passe">
              <div className="relative">
                <Input
                  id="password"
                  type={visible ? "text" : "password"}
                  autoComplete="current-password"
                  className="pr-13"
                  value={password}
                  onChange={(event) => {
                    setPassword(event.target.value);
                    setError("");
                  }}
                  required
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="absolute top-0.5 right-0.5"
                  aria-label={visible ? "Ocultar palavra-passe" : "Mostrar palavra-passe"}
                  aria-controls="password"
                  onClick={() => setVisible(!visible)}
                >
                  {visible ? <EyeOff aria-hidden="true" /> : <Eye aria-hidden="true" />}
                </Button>
              </div>
            </Field>
            {error && <FormError message={error} />}
            <Button type="submit" size="lg" className="mt-1 w-full" disabled={pending}>
              {pending ? "A entrar…" : "Entrar"} <ArrowRight aria-hidden="true" />
            </Button>
          </form>
        </div>
      </div>
    </main>
  );
}
