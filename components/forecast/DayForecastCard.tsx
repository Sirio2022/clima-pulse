import { Droplet } from "lucide-react"
import {
  formatDayLabel,
  formatShortDate,
  formatTemperature
} from "@/lib/format"
import { WEATHER_ICONS } from "@/lib/weather-icons"
import { getWeatherInfo } from "@/lib/weather-codes"
import type { DailyForecast } from "@/types/weather"

interface DayForecastCardProps {
  readonly day: DailyForecast
  readonly index: number
  readonly totalDays: number
  readonly isSelected: boolean
  readonly isDark: boolean
  readonly onSelect: () => void
}

export function DayForecastCard({
  day,
  index,
  totalDays,
  isSelected,
  isDark,
  onSelect
}: DayForecastCardProps) {
  const info = getWeatherInfo(day.weatherCode, true)
  const WeatherGlyph = WEATHER_ICONS[info.icon]
  const isLastOddItem = index === totalDays - 1 && totalDays % 2 === 1

  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={isSelected}
      className={`group relative flex flex-col rounded-[22px] border p-3 text-left transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2 sm:p-4 ${
        isSelected
          ? "border-ink bg-ink text-white shadow-[0_22px_42px_-24px_rgba(20,33,43,0.85)] dark:border-sky-400/50 dark:bg-sky-600 dark:shadow-[0_22px_42px_-24px_rgba(2,132,199,0.55)]"
          : "border-ink/6 bg-white/60 text-ink hover:-translate-y-0.5 hover:border-sky-300/80 hover:bg-white hover:shadow-[0_18px_35px_-24px_rgba(20,33,43,0.35)] dark:border-white/10 dark:bg-white/5 dark:hover:border-sky-400/50 dark:hover:bg-white/10 dark:hover:shadow-[0_18px_35px_-24px_rgba(0,0,0,0.6)]"
      } ${isLastOddItem ? "max-lg:col-span-2 lg:col-span-1" : ""}`}
    >
      <span className="flex items-baseline justify-between gap-2">
        <span className="text-sm font-semibold">
          {formatDayLabel(day.date, index)}
        </span>
        <span
          className={`shrink-0 text-[11px] font-medium ${
            isSelected ? "text-white/50 dark:text-white/75" : "text-ink/40"
          }`}
        >
          {formatShortDate(day.date)}
        </span>
      </span>

      <span className="my-3 flex items-center justify-between gap-2">
        <WeatherGlyph
          className={`h-11 w-11 shrink-0 sm:h-14 sm:w-14 ${
            isSelected || isDark ? "text-white" : "text-ink"
          }`}
        />
        <span className="flex flex-col items-end gap-1.5">
          <span className="text-[22px] font-semibold leading-none tracking-[-0.03em]">
            {formatTemperature(day.temperatureMax)}
          </span>
          <span
            className={`text-sm font-medium leading-none ${
              isSelected ? "text-white/50 dark:text-white/75" : "text-ink/40"
            }`}
          >
            {formatTemperature(day.temperatureMin)}
          </span>
        </span>
      </span>

      <span className="flex items-center justify-between gap-2">
        <span
          className={`text-[11px] font-medium ${
            isSelected ? "text-white/55 dark:text-white/80" : "text-ink/45"
          }`}
        >
          Lluvia
        </span>
        <span
          className={`inline-flex shrink-0 items-center gap-0.5 text-[11px] font-semibold ${
            isSelected ? "text-sky-200" : "text-sky-700/75 dark:text-sky-300"
          }`}
        >
          <Droplet className="h-3 w-3" />
          {Math.round(day.precipitationProbabilityMax)}%
        </span>
      </span>
    </button>
  )
}
