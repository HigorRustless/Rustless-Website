import type { Metadata } from "next";
import "@fontsource-variable/archivo";
import "@fontsource-variable/manrope";
import "@fontsource/ibm-plex-mono/400.css";
import "./globals.css";
import { Header } from "@/components/Header";
import { SiteFooter } from "@/components/SiteFooter";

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
      <body><Header />{children}<SiteFooter /></body>
    </html>
  );
}
