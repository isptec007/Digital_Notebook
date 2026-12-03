
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Eye, EyeOff, LockKeyhole } from "lucide-react";

export default function Login() {
  const router = useRouter();

  const [showPassword, setShowPassword] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({
    username: "",
    password: "",
  });

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const newErrors = {
      username: username.trim() ? "" : "O utilizador é obrigatório.",
      password: password ? "" : "A palavra-passe é obrigatória.",
    };

    setErrors(newErrors);

    if (newErrors.username || newErrors.password) return;

    router.push("/");
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F1F5F9] px-4 py-10">
      <section className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-sm sm:p-10">
        <header className="mb-10 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#1E3A8A] text-white">
            <LockKeyhole size={27} />
          </div>

          <h1 className="text-2xl font-bold text-[#1E293B]">Lukaya</h1>
          <p className="mt-1 text-sm text-slate-500">
            Caderneta do Coordenador de Turno
          </p>
        </header>

        <div className="mb-8">
          <h2 className="text-2xl font-bold text-[#1E293B]">
            Bem-vindo de volta
          </h2>
          <p className="mt-2 text-sm text-slate-500">
            Introduza os seus dados para aceder à plataforma.
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          <div>
            <label htmlFor="username" className="mb-2 block text-sm font-medium text-slate-700">
              Utilizador
            </label>

            <input
              id="username"
              name="username"
              type="text"
              value={username}
              onChange={(event) => {
                setUsername(event.target.value);
                setErrors((prev) => ({ ...prev, username: "" }));
              }}
              placeholder="Introduza o seu utilizador"
              autoComplete="username"
              aria-invalid={Boolean(errors.username)}
              className={`w-full rounded-lg border px-4 py-3 text-sm outline-none ${
                errors.username
                  ? "border-red-500"
                  : "border-slate-300 focus:border-blue-600"
              }`}
            />

            {errors.username && (
              <p className="mt-1 text-xs text-red-600">{errors.username}</p>
            )}
          </div>

          <div>
            <label htmlFor="password" className="mb-2 block text-sm font-medium text-slate-700">
              Palavra-passe
            </label>

            <div className="relative">
              <input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(event) => {
                  setPassword(event.target.value);
                  setErrors((prev) => ({ ...prev, password: "" }));
                }}
                placeholder="Introduza a sua palavra-passe"
                autoComplete="current-password"
                aria-invalid={Boolean(errors.password)}
                className={`w-full rounded-lg border px-4 py-3 pr-12 text-sm outline-none ${
                  errors.password
                    ? "border-red-500"
                    : "border-slate-300 focus:border-blue-600"
                }`}
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? "Ocultar palavra-passe" : "Mostrar palavra-passe"}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
              >
                {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
              </button>
            </div>

            {errors.password && (
              <p className="mt-1 text-xs text-red-600">{errors.password}</p>
            )}
          </div>

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            Iniciar sessão
            <ArrowRight size={17} />
          </button>
        </form>

        <footer className="mt-8 border-t border-slate-100 pt-6 text-center">
          <p className="text-xs text-slate-500">
            Acesso reservado aos coordenadores.
          </p>
        </footer>
      </section>
    </main>
  );
}
