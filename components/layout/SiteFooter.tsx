import { ArrowUpRight } from "lucide-react"
export function SiteFooter() {
  return (
    <footer className="mx-auto w-full max-w-6xl px-4 pb-8 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-3 border-t border-ink/10 pt-6 text-xs text-ink/50 sm:flex-row sm:items-center sm:justify-between">
        <p>
          {"Clima Pulse"}
          <span className="mx-1.5 text-ink/25">·</span>
          {"El cielo, a tiempo."}
        </p>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <p className="flex flex-wrap items-center gap-x-1.5 gap-y-1">
            {"Datos meteorológicos de"}
            <a
              href="https://open-meteo.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-ink/70 underline decoration-ink/20 underline-offset-4 transition hover:text-sky-700 hover:decoration-sky-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2 focus-visible:ring-offset-cream dark:hover:text-sky-300 dark:hover:decoration-sky-300"
            >
              {"Open-Meteo"}
              <span className="sr-only"> (se abre en una nueva pestaña)</span>
              <ArrowUpRight className="size-3" />
            </a>
          </p>
          <p className="flex flex-wrap items-center gap-x-1.5 gap-y-1">
            {"Hecho por"}
            <a
              href="https://github.com/Sirio2022"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-ink/70 underline decoration-ink/20 underline-offset-4 transition hover:text-sky-700 hover:decoration-sky-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2 focus-visible:ring-offset-cream dark:hover:text-sky-300 dark:hover:decoration-sky-300"
            >
              {"Sirio2022 en GitHub"}
              <span className="sr-only"> (se abre en una nueva pestaña)</span>
              <ArrowUpRight className="size-3" />
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
