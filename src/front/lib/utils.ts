import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/** Combina utilitários Tailwind e permite personalizar componentes shadcn/ui. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
