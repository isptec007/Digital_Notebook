"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { ArrowRight, Eye, EyeOff } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Brand } from "@/components/caderneta/shell";
import { Field, FormError } from "@/components/caderneta/ui";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { contaDemo } from "@/lib/demo-data";
import { setDemoSession } from "@/lib/caderneta";
import { routes } from "@/lib/routes";

/** Permite entrar com as credenciais fictícias da demonstração. */
export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [visible, setVisible] = useState(false);
  const [error, setError] = useState("");

  /** Valida a conta de demonstração e abre a página inicial. */
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (email.trim().toLowerCase() !== contaDemo.email || password !== contaDemo.password) {
      setError(
        "O e-mail ou a palavra-passe está incorrecto. Confere os dados ou preenche a conta de demonstração.",
      );
      return;
    }
    setDemoSession(true);
    router.replace(routes.inicio);
  }

  /** Preenche a conta fictícia para facilitar a avaliação da interface. */
  function fillDemo() {
    setEmail(contaDemo.email);
    setPassword(contaDemo.password);
    setError("");
    document.getElementById("login-submit")?.focus();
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
            <Button id="login-submit" type="submit" size="lg" className="mt-1 w-full">
              Entrar <ArrowRight aria-hidden="true" />
            </Button>
          </form>
          <div className="mt-7 flex flex-col gap-3 rounded-xl border bg-background p-4">
            <p className="text-sm leading-relaxed text-muted-foreground">
              Usa a conta fictícia para explorar os registos de demonstração.
            </p>
            <Button type="button" variant="outline" onClick={fillDemo}>
              Preencher conta de demonstração
            </Button>
          </div>
        </div>
      </div>
    </main>
  );
}
