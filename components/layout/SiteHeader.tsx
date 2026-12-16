import { PulseLogo } from "@/components/layout/PulseLogo"
import { ThemeToggle } from "@/components/layout/ThemeToggle"
import Link from "next/link"

function LiveDataBadge() {
  return (
    <span className="inline-flex shrink-0 items-center gap-2 rounded-full border border-white/80 bg-white/60 px-3 py-2 text-[11px] font-semibold text-ink/65 shadow-sm backdrop-blur-md sm:px-3.5 sm:text-xs dark:border-white/10 dark:bg-white/5">
      <span className="relative flex size-2" aria-hidden="true">
        <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-60 motion-reduce:hidden" />
        <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
      </span>
      <span className="sm:hidden">En vivo</span>
      <span className="hidden sm:inline">
        {"Datos en vivo"}
        <span className="mx-1 text-ink/25">·</span>
        <span className="font-medium text-ink/45">Open-Meteo</span>
      </span>
    </span>
  )
}

export function SiteHeader() {
  return (
    <header className="mx-auto flex w-full max-w-6xl items-center justify-between gap-3 px-4 py-5 sm:px-6 sm:py-6 lg:px-8">
      <Link
        href="/"
        aria-label="Clima Pulse, inicio"
        className="inline-flex min-w-0 shrink-0 items-center gap-3 rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-4 focus-visible:ring-offset-cream"
      >
        <PulseLogo className="size-10 shrink-0 drop-shadow-[0_10px_18px_rgba(20,33,43,0.22)] dark:drop-shadow-[0_10px_18px_rgba(0,0,0,0.55)]" />
        <span className="flex min-w-0 flex-col leading-none">
          <span className="truncate font-display text-[25px] tracking-[-0.01em] text-ink sm:text-[27px]">
            Clima Pulse
          </span>
          <span className="mt-1 hidden text-[10px] font-semibold uppercase tracking-[0.22em] text-ink/40 sm:block">
            El cielo, a tiempo
          </span>
        </span>
      </Link>

      <div className="flex shrink-0 items-center gap-2">
        <LiveDataBadge />
        <ThemeToggle />
      </div>
    </header>
  )
}
