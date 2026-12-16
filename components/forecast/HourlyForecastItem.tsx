import { Droplet } from "lucide-react"
import { formatClockTime, formatTemperature } from "@/lib/format"
import { NIGHT_WEATHER_ICONS, WEATHER_ICONS } from "@/lib/weather-icons"
import { getWeatherInfo } from "@/lib/weather-codes"
import type { HourlyForecast as HourlyForecastEntry } from "@/types/weather"

interface HourlyForecastItemProps {
  readonly hour: HourlyForecastEntry
  readonly isNow: boolean
  readonly isDark: boolean
}

export function HourlyForecastItem({
  hour,
  isNow,
  isDark
}: HourlyForecastItemProps) {
  const info = getWeatherInfo(hour.weatherCode, hour.isDay)
  const rainChance = Math.round(hour.precipitationProbability)
  const WeatherGlyph =
    (hour.isDay ? undefined : NIGHT_WEATHER_ICONS[info.icon]) ??
    WEATHER_ICONS[info.icon]

  return (
    <li
      className={`flex min-w-20 shrink-0 snap-start flex-col items-center gap-1.5 rounded-[20px] px-2.5 py-3.5 transition-colors sm:min-w-21.5 ${
        isNow
          ? "bg-ink text-white shadow-[0_18px_32px_-20px_rgba(20,33,43,0.8)] dark:bg-sky-600 dark:shadow-[0_18px_32px_-20px_rgba(2,132,199,0.6)]"
          : "bg-white/55 text-ink hover:bg-white dark:bg-white/5 dark:hover:bg-white/10"
      }`}
    >
      <span
        className={`text-[11px] font-semibold uppercase tracking-[0.08em] ${
          isNow ? "text-white/85" : "text-ink/45"
        }`}
      >
        {isNow ? "Ahora" : formatClockTime(hour.time)}
      </span>
      <WeatherGlyph
        className={`h-11 w-11 ${isNow || isDark ? "text-white" : "text-ink"}`}
      />
      <span className="text-[17px] font-semibold leading-none tracking-tight">
        {formatTemperature(hour.temperature)}
      </span>
      <span
        className={`inline-flex items-center gap-0.5 text-[11px] font-semibold leading-none ${
          isNow ? "text-sky-200" : "text-sky-700/75 dark:text-sky-300"
        }`}
      >
        <Droplet className="h-3 w-3" />
        {rainChance}%
      </span>
    </li>
  )
}
