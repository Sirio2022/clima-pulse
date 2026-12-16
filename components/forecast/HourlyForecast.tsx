import { HourlyForecastItem } from "@/components/forecast/HourlyForecastItem"
import { ChevronLeftIcon, ChevronRightIcon } from "@/components/icons"
import { useHourlyScroll } from "@/hooks/use-hourly-scroll"
import { useTheme } from "@/lib/theme"
import type { HourlyForecast as HourlyForecastEntry } from "@/types/weather"

interface HourlyForecastProps {
  readonly hourly: readonly HourlyForecastEntry[]
}

const SCROLL_BUTTON_CLASS =
  "flex h-8 w-8 items-center justify-center rounded-full border border-ink/8 bg-white/65 text-ink/60 transition hover:border-sky-300 hover:bg-white hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 active:scale-95 dark:border-white/10 dark:bg-white/5 dark:hover:border-sky-400/50 dark:hover:bg-white/10"

export function HourlyForecast({ hourly }: HourlyForecastProps) {
  const { scrollRef, scrollByDirection } = useHourlyScroll()
  const isDark = useTheme() === "dark"

  if (hourly.length === 0) return null

  return (
    <div className="mt-7">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-baseline gap-2.5">
          <h3 className="text-sm font-semibold text-ink">Próximas 24 horas</h3>
          <span className="hidden text-xs text-ink/40 sm:inline">
            Desliza para explorar
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => scrollByDirection(-1)}
            aria-label="Ver horas anteriores"
            className={SCROLL_BUTTON_CLASS}
          >
            <ChevronLeftIcon className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollByDirection(1)}
            aria-label="Ver horas siguientes"
            className={SCROLL_BUTTON_CLASS}
          >
            <ChevronRightIcon className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div
        ref={scrollRef}
        role="list"
        aria-label="Pronóstico por hora"
        className="forecast-scroll -mx-1 mt-3 flex snap-x gap-2 overflow-x-auto px-1 pb-3"
      >
        {hourly.map((hour, index) => (
          <HourlyForecastItem
            key={hour.time}
            hour={hour}
            isNow={index === 0}
            isDark={isDark}
          />
        ))}
      </div>
    </div>
  )
}
