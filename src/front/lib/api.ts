"use client";

import { useCallback, useEffect, useState } from "react";

export const sessaoExpirada = "lukaya:sessao-expirada";

export class ApiError extends Error {
  constructor(
    public readonly status: number,
    message: string,
  ) {
    super(message);
  }
}

/** Faz pedidos JSON no mesmo domínio e sinaliza quando é necessário voltar a autenticar. */
export async function api<T>(
  path: string,
  options?: { method?: "POST" | "PUT"; body?: object; signal?: AbortSignal },
) {
  let response: Response;
  try {
    response = await fetch("/api/caderneta" + path, {
      method: options?.method,
      headers: options?.body ? { "Content-Type": "application/json" } : undefined,
      body: options?.body ? JSON.stringify(options.body) : undefined,
      signal: options?.signal,
      cache: "no-store",
    });
  } catch (error) {
    if (options?.signal?.aborted) throw error;
    throw new ApiError(503, "A ligação falhou. Verifica a rede e tenta novamente.");
  }

  const data = await response.json().catch(() => null);
  if (response.ok) return data as T;
  const { status } = response;
  if (status === 401 && !path.startsWith("/auth/")) window.dispatchEvent(new Event(sessaoExpirada));
  const fallback = status === 404 ? "Registo não encontrado." : "Não foi possível concluir o pedido.";
  const validation = {
    email: "Indica um e-mail válido.",
    password: "Indica a palavra-passe.",
    codigo_convite: "Indica o código de convite da instituição.",
    nome: "Confere o nome.",
    codigo: "Confere o código da turma.",
    ano_lectivo: "Confere o ano lectivo.",
    numero_processo: "Confere o número de processo.",
    turma_id: "Selecciona uma turma válida.",
    titulo: "Confere o título.",
    ocorrida_em: "Confere a data e hora da ocorrência.",
    local: "Confere o local da ocorrência.",
    descricao: "Confere a descrição.",
    data_decisao: "Confere a data da decisão.",
    aluno_id: "Selecciona um aluno válido.",
  };
  const field = data?.errors?.[0]?.field as keyof typeof validation | undefined;
  const message =
    path === "/auth/login" && (status === 400 || status === 401)
      ? "O e-mail ou a palavra-passe está incorrecto, ou a conta está inactiva."
      : status === 422 && path === "/auth/signup" && field === "password"
        ? "A palavra-passe deve ter entre 12 e 128 caracteres."
        : status === 422 && field
          ? Object.hasOwn(validation, field)
            ? validation[field]
            : "Confere os dados indicados e tenta novamente."
          : (data?.message ?? fallback);
  throw new ApiError(status, message);
}

type Read<T> = { path: string; version: number; data?: T; error?: ApiError };

/** Consulta um recurso, cancela pesquisas antigas e permite actualizar após uma gravação. */
export function useApi<T>(path: string | null) {
  const [version, setVersion] = useState(0);
  const [result, setResult] = useState<Read<T>>();
  const current = result?.path === path && result.version === version ? result : undefined;

  useEffect(() => {
    if (!path) return;
    const controller = new AbortController();
    api<T>(path, { signal: controller.signal }).then(
      (data) => {
        if (!controller.signal.aborted) setResult({ path, version, data });
      },
      (error: ApiError) => {
        if (!controller.signal.aborted) setResult({ path, version, error });
      },
    );
    return () => controller.abort();
  }, [path, version]);

  const reload = useCallback(() => setVersion((value) => value + 1), []);
  return {
    data: current?.data,
    error: current?.error,
    loading: Boolean(path) && !current,
    reload,
  };
}

/** Constrói filtros de consulta sem enviar valores vazios. */
export function queryPath(path: string, fields: Record<string, string | number | undefined>) {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(fields)) {
    if (value !== undefined && value !== "") params.set(key, String(value));
  }
  return params.size ? path + "?" + params : path;
}

/** Aguarda uma pausa na escrita para evitar uma consulta por tecla. */
export function usePesquisa(value: string) {
  const [term, setTerm] = useState(value.trim());
  useEffect(() => {
    const timer = setTimeout(() => setTerm(value.trim()), 250);
    return () => clearTimeout(timer);
  }, [value]);
  return term;
}

/** Limita os identificadores de navegação ao intervalo suportado pelo PostgreSQL. */
export function validId(value: string | null): value is string {
  return value !== null && /^\d{1,10}$/.test(value) && Number(value) > 0 && Number(value) <= 2147483647;
}
