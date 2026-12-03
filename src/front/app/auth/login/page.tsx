
"use client";

import { useState } from "react";
import { ArrowRight, Eye, EyeOff, LockKeyhole } from "lucide-react";

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F1F5F9] px-4 py-10">
      <section className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-sm sm:p-10">

        <header className="mb-10 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#1E3A8A] text-white">
            <LockKeyhole size={27} />
          </div>

          <h1 className="text-2xl font-bold tracking-tight text-[#1E293B]">
            Lukaya
          </h1>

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

        <form className="space-y-5">
          <div>
            <label htmlFor="username" className="mb-2 block text-sm font-medium text-slate-700">
              Utilizador
            </label>

            <input
              id="username"
              name="username"
              type="text"
              placeholder="Introduza o seu utilizador"
              autoComplete="username"
              required
              className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
            />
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
                placeholder="Introduza a sua palavra-passe"
                autoComplete="current-password"
                required
                className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 pr-12 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? "Ocultar palavra-passe" : "Mostrar palavra-passe"}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-slate-700"
              >
                {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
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
