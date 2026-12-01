// app/layout.tsx
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ao">
      <body>{children}</body>
    </html>
  );
}
