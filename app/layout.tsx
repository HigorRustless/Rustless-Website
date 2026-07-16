import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Rustless Technology | Protecção estratégica anticorrosiva",
  description: "Tecnologia proprietária, engenharia aplicada e monitorização contínua para proteger activos metálicos críticos.",
  metadataBase: new URL("https://www.rustless.com"),
  openGraph: {
    title: "Rustless Technology",
    description: "Protecção estratégica para activos metálicos críticos.",
    type: "website",
    locale: "pt_PT",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-PT">
      <body>{children}</body>
    </html>
  );
}
