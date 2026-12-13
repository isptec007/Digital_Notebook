"use client";

import Link from "next/link";
import { ArrowRight, Check, Eye, EyeOff } from "lucide-react";
import { useState, type FormEvent } from "react";
import { AuthLayout } from "@/components/caderneta/auth-layout";
import { Field, FormError, textField } from "@/components/caderneta/ui";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { api, ApiError } from "@/lib/api";
import { routes } from "@/lib/routes";

/** Permite a inscrição de coordenadores convidados pela instituição. */
export default function Signup() {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [created, setCreated] = useState(false);
  const [visible, setVisible] = useState(false);

  /** Confirma a palavra-passe, envia a inscrição e apresenta o acesso ao login. */
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const data = new FormData(event.currentTarget);
    const password = String(data.get("password") ?? "");
    if (password !== data.get("confirmacao")) {
      setError("As palavras-passe não coincidem.");
      document.getElementById("signup-confirmacao")?.focus();
      return;
    }

    setPending(true);
    setError("");
    try {
      await api("/auth/signup", {
        method: "POST",
        body: {
          nome: textField(data, "nome"),
          email: textField(data, "email"),
          password,
          codigo_convite: textField(data, "codigo_convite"),
        },
      });
      setCreated(true);
    } catch (error) {
      setError(
        error instanceof ApiError && error.status === 409
          ? "Este e-mail já está associado a uma conta. Experimenta iniciar sessão."
          : error instanceof Error
            ? error.message
            : "Não foi possível criar a conta.",
      );
    } finally {
      setPending(false);
    }
  }

  if (created) {
    return (
      <AuthLayout
        title="Conta criada"
        description="Já podes entrar na Lukaya com o teu e-mail e palavra-passe."
      >
        <p
          role="status"
          className="mt-6 flex items-center gap-2 rounded-md bg-accent p-3 text-sm text-accent-foreground"
        >
          <Check className="size-4" aria-hidden="true" /> Inscrição concluída.
        </p>
        <Button asChild size="lg" className="mt-5">
          <Link href={routes.login}>
            Iniciar sessão <ArrowRight aria-hidden="true" />
          </Link>
        </Button>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout
      title="Criar conta"
      description="Usa o convite da tua instituição para aceder à Caderneta Digital como coordenador."
    >
      <form className="mt-6 grid gap-4" onSubmit={submit}>
        <Field id="signup-nome" label="Nome completo">
          <Input
            required
            minLength={2}
            maxLength={255}
            id="signup-nome"
            name="nome"
            autoComplete="name"
          />
        </Field>
        <Field id="signup-email" label="E-mail">
          <Input
            required
            maxLength={254}
            id="signup-email"
            name="email"
            type="email"
            autoComplete="username"
          />
        </Field>
        <Field id="signup-convite" label="Código de convite">
          <Input
            required
            maxLength={128}
            id="signup-convite"
            name="codigo_convite"
            autoComplete="off"
            spellCheck={false}
          />
        </Field>
        <Field id="signup-password" label="Palavra-passe" hint="Usa pelo menos 12 caracteres.">
          <div className="relative">
            <Input
              required
              minLength={12}
              maxLength={128}
              id="signup-password"
              name="password"
              className="pr-13"
              type={visible ? "text" : "password"}
              autoComplete="new-password"
              aria-describedby="signup-password-hint"
            />
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="absolute top-0.5 right-0.5"
              aria-label={visible ? "Ocultar palavras-passe" : "Mostrar palavras-passe"}
              aria-controls="signup-password signup-confirmacao"
              onClick={() => setVisible(!visible)}
            >
              {visible ? <EyeOff aria-hidden="true" /> : <Eye aria-hidden="true" />}
            </Button>
          </div>
        </Field>
        <Field id="signup-confirmacao" label="Confirmar palavra-passe">
          <Input
            required
            minLength={12}
            maxLength={128}
            id="signup-confirmacao"
            name="confirmacao"
            type={visible ? "text" : "password"}
            autoComplete="new-password"
          />
        </Field>
        {error && <FormError message={error} />}
        <Button type="submit" size="lg" disabled={pending}>
          {pending ? "A criar conta…" : "Criar conta"} <ArrowRight aria-hidden="true" />
        </Button>
      </form>
      <p className="mt-5 text-sm text-muted-foreground">
        Já tens conta?{" "}
        <Link href={routes.login} className="font-semibold text-primary underline underline-offset-4">
          Iniciar sessão
        </Link>
      </p>
    </AuthLayout>
  );
}
