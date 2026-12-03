import "./globals.css";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="apt-AO">
      <body>{children}</body>
    </html>
  );
}
