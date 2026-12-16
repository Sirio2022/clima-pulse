import type { Metadata, Viewport } from "next"
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google"
import type { ReactNode } from "react"
import "./globals.css"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"]
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"]
})

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"]
})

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
    type: "website"
  }
}

export const viewport: Viewport = {
  themeColor: "#f4f1e9",
  colorScheme: "light dark",
  width: "device-width",
  initialScale: 1
}

const THEME_INIT_SCRIPT = `(function(){try{var k="clima-pulse:theme:v1";var s=localStorage.getItem(k);var t=s==="dark"||s==="light"?s:(window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");var r=document.documentElement;if(t==="dark")r.classList.add("dark");r.style.colorScheme=t;var m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute("content",t==="dark"?"#0b1118":"#f4f1e9")}catch(e){}})();`

interface RootLayoutProps {
  readonly children: ReactNode
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html
      lang="es"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="min-h-full font-sans">
        <a
          href="#main"
          className="absolute left-4 top-4 z-50 -translate-y-24 rounded-full bg-ink px-4 py-3 text-sm font-semibold text-cream shadow-lg transition-transform focus:translate-y-0 focus:outline-none focus:ring-2 focus:ring-pulse-blue focus:ring-offset-2 focus:ring-offset-cream motion-reduce:transition-none"
        >
          Saltar al contenido principal
        </a>
        {children}
      </body>
    </html>
  )
}
