import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title:
    "Atlántico Autocentros | Presupuesto online de neumáticos y talleres en Canarias",
  description:
    "Solicita tu presupuesto online para neumáticos y servicios de mantenimiento. Encuentra tu autocentro Atlántico más cercano en Canarias.",
  metadataBase: new URL("https://www.atlanticoautocentros.example"),
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
    },
  },
  openGraph: {
    title:
      "Atlántico Autocentros | Presupuesto online de neumáticos y talleres en Canarias",
    description:
      "Solicita tu presupuesto online para neumáticos y servicios de mantenimiento. Encuentra tu autocentro Atlántico más cercano en Canarias.",
    type: "website",
    locale: "es_ES",
  },
  icons: {
    icon: [
      {
        url: "/images/brand/atlantico-logo-mark.png",
        type: "image/png",
      },
    ],
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
