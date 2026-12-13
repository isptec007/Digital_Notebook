"use client";

import { useSyncExternalStore } from "react";
import { dadosDemo, type Caderneta, type Ocorrencia } from "./demo-data";

const storageKey = "lukaya:caderneta:v1";
const sessionKey = "lukaya:sessao";
const changed = "lukaya:alteracao";
let rawSnapshot: string | null = null;
let snapshot = dadosDemo;

/** Actualiza as telas quando os dados mudam nesta página ou noutra janela. */
function subscribe(callback: () => void) {
  window.addEventListener(changed, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(changed, callback);
    window.removeEventListener("storage", callback);
  };
}

/** Lê uma cópia estável dos registos para hidratação e renderizações sucessivas. */
function readData() {
  try {
    const raw = localStorage.getItem(storageKey);
    if (raw !== rawSnapshot) {
      snapshot = raw ? (JSON.parse(raw) as Caderneta) : dadosDemo;
      rawSnapshot = raw;
    }
  } catch {
    // A demonstração continua disponível quando o armazenamento está bloqueado.
  }
  return snapshot;
}

/** Fornece os registos de demonstração a todos os módulos. */
export function useCaderneta() {
  return useSyncExternalStore(subscribe, readData, () => dadosDemo);
}

/** Guarda uma alteração no navegador e notifica as telas abertas. */
export function updateCaderneta(update: (data: Caderneta) => Caderneta) {
  localStorage.setItem(storageKey, JSON.stringify(update(readData())));
  window.dispatchEvent(new Event(changed));
}

/** Distingue a primeira visita da saída explícita da sessão de demonstração. */
export function useDemoSession() {
  return useSyncExternalStore(
    subscribe,
    () => {
      try {
        return sessionStorage.getItem(sessionKey) !== "saiu";
      } catch {
        return true;
      }
    },
    () => true,
  );
}

/** Abre ou termina a sessão fictícia neste separador. */
export function setDemoSession(active: boolean) {
  try {
    sessionStorage.setItem(sessionKey, active ? "entrou" : "saiu");
  } catch {
    // A navegação ainda funciona se o navegador bloquear o armazenamento.
  }
  window.dispatchEvent(new Event(changed));
}

/** Gera um identificador local para um novo registo. */
export function nextId(items: { id: number }[]) {
  return Math.max(0, ...items.map((item) => item.id)) + 1;
}

/** Pesquisa texto ignorando maiúsculas e acentos. */
export function matches(query: string, ...values: string[]) {
  const normalize = (value: string) =>
    value
      .normalize("NFD")
      .replace(/\p{Diacritic}/gu, "")
      .toLowerCase();
  return values.some((value) => normalize(value).includes(normalize(query.trim())));
}

const dataLuanda = new Intl.DateTimeFormat("pt-AO", {
  day: "2-digit",
  month: "short",
  year: "numeric",
  timeZone: "Africa/Luanda",
});
const horaLuanda = new Intl.DateTimeFormat("pt-AO", {
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
  timeZone: "Africa/Luanda",
});

/** Apresenta datas escolares no fuso horário de Luanda. */
export function formatDate(value: string, withTime = false) {
  const date = new Date(value.length === 10 ? value + "T12:00:00+01:00" : value);
  return withTime ? dataLuanda.format(date) + " · " + horaLuanda.format(date) : dataLuanda.format(date);
}

/** Converte um instante num valor para o formulário de data e hora local. */
export function localDateTime(value: string) {
  return new Date(new Date(value).getTime() + 60 * 60 * 1000).toISOString().slice(0, 16);
}

/** Devolve as ocorrências por ordem cronológica inversa. */
export function recent(items: Ocorrencia[]) {
  return items.toSorted(
    (first, second) => Date.parse(second.ocorrida_em) - Date.parse(first.ocorrida_em),
  );
}
