"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, CircleAlert, Search, type LucideIcon } from "lucide-react";
import { useRef, useState, type FormEvent, type ReactNode } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { cn } from "@/lib/utils";
import type { ApiError } from "@/lib/api";
import type { Pagina, Turma } from "@/lib/contratos";

/** Identifica o módulo e destaca a sua acção principal. */
export function PageHeading({
  title,
  description,
  action,
}: {
  title: string;
  description: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="text-[28px] leading-tight font-semibold tracking-[-0.045em] sm:text-[32px]">
          {title}
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">{description}</p>
      </div>
      {action}
    </div>
  );
}

/** Agrupa resultados e controlos numa superfície comum. */
export function Panel({ children, className }: { children: ReactNode; className?: string }) {
  return <Card className={cn("min-w-0 gap-0 py-0 shadow-none", className)}>{children}</Card>;
}

/** Apresenta o título e as acções de uma secção. */
export function PanelHeading({
  title,
  description,
  action,
}: {
  title: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 px-5 pt-5 pb-4 sm:px-6">
      <div>
        <h2 className="text-base font-semibold tracking-tight">{title}</h2>
        {description && <p className="mt-1 text-sm text-muted-foreground">{description}</p>}
      </div>
      {action}
    </div>
  );
}

/** Mantém o mesmo tamanho e contraste nos ícones informativos. */
export function IconTile({ icon: Icon, accent = false }: { icon: LucideIcon; accent?: boolean }) {
  return (
    <span
      className={cn(
        "grid size-10 shrink-0 place-items-center rounded-lg bg-muted text-foreground",
        accent && "bg-accent text-accent-foreground",
      )}
    >
      <Icon className="size-[18px]" aria-hidden="true" />
    </span>
  );
}

/** Mostra se a ocorrência tem decisões registadas. */
export function MeasureBadge({ count }: { count: number }) {
  return (
    <Badge
      variant="secondary"
      className={cn(
        "px-2.5 py-1",
        count ? "bg-[#e8f5ed] text-[#21603e]" : "bg-[#fff2df] text-[#75460d]",
      )}
    >
      {count ? "Com medidas" : "Sem medidas"}
    </Badge>
  );
}

/** Associa um rótulo visível a um controlo. */
export function Field({
  id,
  label,
  children,
  hint,
}: {
  id: string;
  label: string;
  children: ReactNode;
  hint?: string;
}) {
  return (
    <div className="grid min-w-0 gap-2">
      <Label htmlFor={id}>{label}</Label>
      {children}
      {hint && (
        <p id={id + "-hint"} className="text-xs leading-relaxed text-muted-foreground">
          {hint}
        </p>
      )}
    </div>
  );
}

/** Fornece uma pesquisa com nome acessível e indicação do conteúdo esperado. */
export function SearchField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div className="relative min-w-0 grow">
      <Search
        className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground"
        aria-hidden="true"
      />
      <Input
        type="search"
        aria-label={label}
        placeholder={label}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="h-11 rounded-full bg-background pl-10 text-base sm:text-sm"
      />
    </div>
  );
}

/** Mostra as turmas num select nativo, incluindo a opção inicial indicada. */
export function TurmaSelect({
  id,
  turmas,
  placeholder,
  ...props
}: {
  id?: string;
  turmas: Turma[];
  placeholder: string;
} & Omit<React.ComponentProps<"select">, "id" | "size">) {
  return (
    <NativeSelect id={id} {...props}>
      <NativeSelectOption value="" disabled={props.required}>
        {placeholder}
      </NativeSelectOption>
      {turmas.map((turma) => (
        <NativeSelectOption key={turma.id} value={turma.id}>
          {turma.nome} · {turma.ano_lectivo}
        </NativeSelectOption>
      ))}
    </NativeSelect>
  );
}

/** Explica a ausência de dados e oferece uma acção quando existe. */
export function Empty({
  icon: Icon,
  title,
  description,
  action,
}: {
  icon: LucideIcon;
  title: string;
  description: string;
  action?: ReactNode;
}) {
  return (
    <div className="grid justify-items-center gap-2 border-t px-5 py-10 text-center">
      <IconTile icon={Icon} accent />
      <p className="mt-1 font-semibold">{title}</p>
      <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">{description}</p>
      {action}
    </div>
  );
}

/** Anuncia a quantidade de resultados sem deslocar o foco. */
export function Results({
  count,
  singular,
  plural,
}: {
  count: number;
  singular: string;
  plural: string;
}) {
  return (
    <p role="status" className="border-t px-5 py-3.5 text-sm text-muted-foreground sm:px-6">
      {count} {count === 1 ? singular : plural}
    </p>
  );
}

/** Liga uma página de detalhe à sua lista. */
export function BackLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Button asChild variant="ghost" className="-ml-3 w-fit">
      <Link href={href}>
        <ArrowLeft aria-hidden="true" />
        {children}
      </Link>
    </Button>
  );
}

/** Mostra o erro de validação em linguagem do utilizador. */
export function FormError({ message }: { message: string }) {
  return (
    <p
      role="alert"
      className="flex items-start gap-2 rounded-md bg-red-50 p-3 text-sm leading-relaxed text-destructive"
    >
      <CircleAlert className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
      {message}
    </p>
  );
}

/** Apresenta uma confirmação de gravação sem interromper a navegação. */
export function Feedback({ message }: { message: string }) {
  return (
    <p
      role="status"
      className={
        message
          ? "rounded-md border border-[#c7e3cf] bg-[#edf7f0] px-4 py-3 text-sm text-[#21603e]"
          : "sr-only"
      }
    >
      {message}
    </p>
  );
}

/** Partilha o diálogo de edição, a recuperação de erros e o retorno de foco. */
export function FormModal({
  title,
  description,
  submit = "Guardar",
  onClose,
  onSave,
  children,
}: {
  title: string;
  description: string;
  submit?: string;
  onClose: () => void;
  onSave: (data: FormData) => Promise<string | void>;
  children: ReactNode;
}) {
  const [error, setError] = useState("");
  const previousFocus = useRef<HTMLElement | null>(null);
  const submitting = useRef(false);
  const [pending, setPending] = useState(false);

  /** Valida os registos antes de fechar e mantém os valores caso aconteça um erro. */
  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting.current) return;
    submitting.current = true;
    setPending(true);
    setError("");
    try {
      const message = await onSave(new FormData(event.currentTarget));
      if (message) {
        setError(message);
        return;
      }
      onClose();
    } catch (error) {
      setError(error instanceof Error ? error.message : "Não foi possível guardar. Tenta novamente.");
    } finally {
      submitting.current = false;
      setPending(false);
    }
  }

  return (
    <Dialog
      open
      onOpenChange={(open) => {
        if (!open && !submitting.current) onClose();
      }}
    >
      <DialogContent
        className="rounded-2xl sm:max-w-xl"
        showCloseButton={!pending}
        onOpenAutoFocus={() => {
          previousFocus.current = document.activeElement as HTMLElement;
        }}
        onCloseAutoFocus={(event) => {
          event.preventDefault();
          const target = previousFocus.current;
          if (target && target !== document.body && target.isConnected) target.focus();
          else document.getElementById("conteudo")?.focus();
        }}
      >
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>
        <form className="grid gap-4" onSubmit={save}>
          {children}
          {error && <FormError message={error} />}
          <DialogFooter className="mt-2">
            <DialogClose asChild>
              <Button type="button" variant="outline" disabled={pending}>
                Cancelar
              </Button>
            </DialogClose>
            <Button type="submit" disabled={pending}>
              {pending ? "A guardar…" : submit}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

/** Lê e remove espaços periféricos de um campo de texto do formulário. */
export function textField(data: FormData, field: string) {
  return String(data.get(field) ?? "").trim();
}

/** Mostra o texto de identificação e o ícone dos atalhos da página inicial. */
export function QuickLink({
  href,
  icon,
  title,
  description,
}: {
  href: string;
  icon: LucideIcon;
  title: string;
  description: string;
}) {
  return (
    <Link
      href={href}
      className="group flex min-h-16 items-center gap-3 rounded-lg border border-border bg-background px-3 py-2.5 transition-colors hover:border-primary/30 hover:bg-accent"
    >
      <IconTile icon={icon} accent />
      <span className="min-w-0 grow">
        <span className="block text-sm font-semibold">{title}</span>
        <span className="mt-0.5 block text-xs text-muted-foreground">{description}</span>
      </span>
      <ArrowRight
        className="size-4 shrink-0 text-muted-foreground group-hover:text-primary"
        aria-hidden="true"
      />
    </Link>
  );
}

/** Distingue o carregamento de uma falha e permite repetir consultas recuperáveis. */
export function ApiStatus({
  request,
}: {
  request: { loading: boolean; error?: ApiError; reload: () => void };
}) {
  if (request.loading)
    return (
      <p role="status" className="px-5 py-4 text-sm text-muted-foreground">
        A carregar…
      </p>
    );
  if (!request.error) return null;
  return (
    <div className="grid justify-items-start gap-2 px-5 py-4">
      <FormError message={request.error.message} />
      {request.error.status >= 500 && (
        <Button type="button" variant="outline" onClick={request.reload}>
          Tentar novamente
        </Button>
      )}
    </div>
  );
}

/** Navega pelas páginas devolvidas pela API e anuncia o total de resultados. */
export function PageControls({
  meta,
  onPage,
  label,
}: {
  meta: Pagina<unknown>["meta"];
  onPage: (page: number) => void;
  label: string;
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-2 border-t px-5 py-3 sm:px-6">
      <p role="status" className="text-sm text-muted-foreground">
        {meta.total} {label}
      </p>
      {meta.last_page > 1 && (
        <nav aria-label={"Páginas de " + label} className="flex items-center gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            aria-label="Página anterior"
            disabled={meta.current_page <= 1}
            onClick={() => onPage(meta.current_page - 1)}
          >
            <ArrowLeft aria-hidden="true" />
          </Button>
          <span className="text-sm">
            {meta.current_page} / {meta.last_page}
          </span>
          <Button
            type="button"
            variant="outline"
            size="sm"
            aria-label="Próxima página"
            disabled={meta.current_page >= meta.last_page}
            onClick={() => onPage(meta.current_page + 1)}
          >
            <ArrowRight aria-hidden="true" />
          </Button>
        </nav>
      )}
    </div>
  );
}
