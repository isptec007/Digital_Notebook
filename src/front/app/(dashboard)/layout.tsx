import { Shell } from "@/components/caderneta/shell";

/** Aplica a navegação partilhada às páginas de coordenação. */
export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return <Shell>{children}</Shell>;
}
