"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { BookOpen, BookOpenCheck, ChevronRight, CircleHelp, LogOut, Menu } from "lucide-react";
import { Suspense, useEffect, useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { api, ApiError, sessaoExpirada, useApi } from "@/lib/api";
import type { Perfil } from "@/lib/contratos";
import { ApiStatus, FormError } from "./ui";
import { navItems, routes } from "@/lib/routes";
import { cn } from "@/lib/utils";

/** Identifica a Caderneta na navegação e na página de login. */
export function Brand({ href = "/" }: { href?: string }) {
  return (
    <Link href={href} className="inline-flex w-fit items-center gap-3 rounded-md">
      <span className="grid size-10 place-items-center rounded-[11px] bg-primary text-white">
        <BookOpenCheck className="size-5" aria-hidden="true" />
      </span>
      <span>
        <span className="block text-[20px] leading-5 font-bold tracking-[-0.055em]">Lukaya</span>
        <span className="mt-1 block text-[12px] text-muted-foreground">Caderneta Digital</span>
      </span>
    </Link>
  );
}

/** Renderiza o mesmo menu no computador e no painel móvel. */
function Navigation({ pathname, onNavigate }: { pathname: string; onNavigate?: () => void }) {
  return (
    <nav aria-label="Menu principal" className="grid gap-1">
      {navItems.map(({ title, href, icon: Icon }) => (
        <Link
          key={href}
          href={href}
          onClick={onNavigate}
          aria-current={pathname === href ? "page" : undefined}
          className={cn(
            "flex min-h-11 items-center gap-3 rounded-lg px-3 text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground",
            pathname === href &&
              "bg-accent font-semibold text-accent-foreground hover:bg-accent hover:text-accent-foreground",
          )}
        >
          <Icon className="size-[18px]" aria-hidden="true" />
          {title}
        </Link>
      ))}
    </nav>
  );
}

/** Expõe a saída e a ajuda em ambos os tamanhos de navegação. */
function SidebarFooter({ profile, onNavigate }: { profile: Perfil; onNavigate?: () => void }) {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const name = profile.nome || profile.email;
  const initials = name
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word.charAt(0))
    .join("")
    .toUpperCase();

  /** Revoga a sessão no backend e volta ao login. */
  async function logout() {
    if (pending) return;
    setPending(true);
    setError("");
    try {
      await api("/auth/logout", { method: "POST" });
    } catch (error) {
      if (!(error instanceof ApiError && (error.status === 401 || error.status === 403))) {
        setError(error instanceof Error ? error.message : "Não foi possível terminar a sessão.");
        setPending(false);
        return;
      }
    }
    onNavigate?.();
    window.location.replace(routes.login);
  }

  return (
    <div className="mt-auto grid gap-3 pt-8">
      {profile.tipo === "COORDENADOR" && (
        <Button variant="ghost" asChild className="justify-start px-3 text-muted-foreground">
          <Link href="/about" onClick={onNavigate}>
            <CircleHelp aria-hidden="true" /> Ajuda
          </Link>
        </Button>
      )}
      {error && <FormError message={error} />}
      <div className="flex items-center gap-3 border-t pt-4">
        <span
          aria-hidden="true"
          className="grid size-9 shrink-0 place-items-center rounded-full bg-accent text-xs font-bold text-accent-foreground"
        >
          {initials}
        </span>
        <span className="min-w-0 grow">
          <span className="block truncate text-sm font-semibold">{name}</span>
          <span className="block text-xs text-muted-foreground">
            {profile.tipo === "ADMIN" ? "Administrador" : "Coordenação de turno"}
          </span>
        </span>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={logout}
          disabled={pending}
          aria-label="Terminar sessão"
          title="Terminar sessão"
        >
          <LogOut aria-hidden="true" />
        </Button>
      </div>
    </div>
  );
}

/** Mantém o contexto de navegação e o acesso ao conteúdo em qualquer ecrã. */
export function Shell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const session = useApi<Perfil>("/auth/me");
  const { data: profile, error, reload } = session;
  const needsLogin = error?.status === 401 || error?.status === 403;
  const [open, setOpen] = useState(false);
  const current =
    navItems.find((item) => item.href === pathname)?.title ??
    (pathname === "/about" ? "Ajuda" : "Relatórios");

  useEffect(() => {
    window.addEventListener(sessaoExpirada, reload);
    return () => window.removeEventListener(sessaoExpirada, reload);
  }, [reload]);

  useEffect(() => {
    if (needsLogin) {
      const next = window.location.pathname + window.location.search;
      router.replace(routes.login + "?next=" + encodeURIComponent(next));
    }
  }, [needsLogin, router]);

  if (!profile) {
    return (
      <main className="p-6">
        {needsLogin ? <p role="status">A abrir o início de sessão…</p> : <ApiStatus request={session} />}
      </main>
    );
  }

  const coordinator = profile.tipo === "COORDENADOR";

  return (
    <div className="min-h-dvh">
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:rounded-md focus:bg-background focus:p-3"
      >
        Saltar para o conteúdo
      </a>
      <aside className="fixed inset-y-0 left-0 hidden w-61 flex-col overflow-y-auto border-r bg-background px-4 pt-7 pb-5 lg:flex">
        <div className="px-2">
          <Brand />
        </div>
        {coordinator && (
          <>
            <p className="mt-11 mb-3 px-3 text-[11px] font-semibold tracking-[0.12em] text-muted-foreground uppercase">
              Área de trabalho
            </p>
            <Navigation pathname={pathname} />
          </>
        )}
        <SidebarFooter profile={profile} />
      </aside>

      <div className="lg:pl-61">
        <header className="flex min-h-[68px] items-center justify-between gap-3 border-b bg-background px-4 sm:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild>
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  aria-label="Abrir menu"
                  className="lg:hidden"
                >
                  <Menu aria-hidden="true" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-[min(88vw,320px)] gap-0 overflow-y-auto p-5">
                <SheetTitle className="sr-only">Navegação</SheetTitle>
                <SheetDescription className="sr-only">Módulos da Caderneta Digital</SheetDescription>
                <SheetClose asChild>
                  <Link href="/" className="mb-7 flex w-fit items-center gap-2 font-semibold">
                    <BookOpenCheck aria-hidden="true" className="size-5 text-primary" /> Lukaya
                  </Link>
                </SheetClose>
                {coordinator && <Navigation pathname={pathname} onNavigate={() => setOpen(false)} />}
                <SidebarFooter profile={profile} onNavigate={() => setOpen(false)} />
              </SheetContent>
            </Sheet>
            <div className="flex min-w-0 items-center gap-2 text-sm">
              <BookOpen className="hidden size-4 text-muted-foreground lg:block" aria-hidden="true" />
              <span className="hidden text-muted-foreground sm:inline">Caderneta Digital</span>
              <ChevronRight
                className="hidden size-3.5 shrink-0 text-muted-foreground sm:block"
                aria-hidden="true"
              />
              <span className="truncate font-medium">{coordinator ? current : "A minha conta"}</span>
            </div>
          </div>
        </header>

        <main
          id="conteudo"
          tabIndex={-1}
          className="mx-auto grid max-w-[1344px] gap-6 px-4 pt-6 pb-12 sm:px-8 sm:pt-8 lg:gap-7"
        >
          <Suspense
            fallback={
              <p role="status" className="text-sm text-muted-foreground">
                A carregar a página…
              </p>
            }
          >
            {coordinator ? (
              children
            ) : (
              <section>
                <h1 className="text-2xl font-semibold">A minha conta</h1>
                <p className="mt-2 text-sm text-muted-foreground">
                  Os módulos académicos estão disponíveis para coordenadores.
                </p>
              </section>
            )}
          </Suspense>
        </main>
      </div>
    </div>
  );
}
