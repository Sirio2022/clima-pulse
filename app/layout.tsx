import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Clima Pulse — El tiempo en cualquier ciudad",
  description:
    "Consulta el clima actual y el pronóstico de 7 días de cualquier ciudad del mundo. Guarda tus favoritos y vuelve a ellos con un clic. Datos en vivo de Open-Meteo.",
  applicationName: "Clima Pulse",
  keywords: ["clima", "tiempo", "pronóstico", "Open-Meteo", "weather"],
  openGraph: {
    title: "Clima Pulse — El pulso del cielo, donde estés",
    description:
      "Clima actual, pronóstico por horas y 7 días, y tus ciudades favoritas en un solo lugar.",
    locale: "es_ES",
    siteName: "Clima Pulse",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#f4f1e9",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

interface RootLayoutProps {
  readonly children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable} h-full antialiased`}
    >
      <body className="min-h-full font-sans">{children}</body>
    </html>
  );
}
