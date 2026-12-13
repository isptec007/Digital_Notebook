"use client";

import Link from "next/link";
import { ArrowRight, Eye, EyeOff } from "lucide-react";
import { useState, type FormEvent } from "react";
import { AuthLayout } from "@/components/caderneta/auth-layout";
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
      const next = new URLSearchParams(window.location.search).get("next") ?? routes.painel;
      const origin = window.location.origin;
      const target = URL.canParse(next, origin) ? new URL(next, origin) : new URL(routes.painel, origin);
      const allowed = target.origin === origin && !/^\/(?:auth|api)(?:\/|$)/.test(target.pathname);
      window.location.replace(allowed ? target.pathname + target.search : routes.painel);
    } catch (error) {
      setError(error instanceof Error ? error.message : "Não foi possível iniciar sessão.");
    } finally {
      setPending(false);
    }
  }

  return (
    <AuthLayout title="Iniciar sessão" description="Acede à área de coordenação da Caderneta Digital.">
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
      <p className="mt-6 text-sm text-muted-foreground">
        Tens um convite da instituição?{" "}
        <Link href={routes.signup} className="font-semibold text-primary underline underline-offset-4">
          Criar conta
        </Link>
      </p>
    </AuthLayout>
  );
}
