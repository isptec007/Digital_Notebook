import type { Metadata } from "next";
import "@fontsource-variable/inter";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Lukaya — Caderneta Digital", template: "%s | Lukaya" },
  description: "Caderneta digital do coordenador de turno.",
};

/** Define o idioma, os metadados e os estilos partilhados. */
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-AO">
      <body>{children}</body>
    </html>
  );
}
