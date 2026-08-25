import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://conceptos-estudio-digital.familiacorleone1234.chatgpt.site"),
  title: "Conceptos de landing — Estudio digital",
  description: "Tres direcciones visuales para una firma de estrategia, marketing y desarrollo web.",
  icons: { icon: "/brand-mark.svg", shortcut: "/brand-mark.svg" },
  openGraph: {
    title: "Tres formas de diseñar lo que sigue.",
    description: "Estrategia · Marketing · Desarrollo web",
    images: [{ url: "/og.png", width: 1730, height: 909, alt: "Tres formas de diseñar lo que sigue" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tres formas de diseñar lo que sigue.",
    description: "Estrategia · Marketing · Desarrollo web",
    images: ["/og.png"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="es"><body>{children}</body></html>;
}
