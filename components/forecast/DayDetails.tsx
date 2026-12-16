import { ForecastDetailItem } from "@/components/forecast/ForecastDetailItem"
import {
  DropletIcon,
  SunIcon,
  SunriseIcon,
  SunsetIcon,
  ThermometerIcon,
  WindIcon
} from "@/components/icons"
import {
  formatClockTime,
  formatLongDate,
  formatTemperature,
  formatUvIndex
} from "@/lib/format"
import { getWeatherInfo } from "@/lib/weather-codes"
import type { DailyForecast } from "@/types/weather"

interface DayDetailsProps {
  readonly day: DailyForecast
}

export function DayDetails({ day }: DayDetailsProps) {
  const info = getWeatherInfo(day.weatherCode, true)

  return (
    <div className="favorite-enter mt-4 rounded-3xl border border-ink/6 bg-ink/3.5 p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm font-semibold text-ink">
          {formatLongDate(day.date)}
        </p>
        <span className="inline-flex items-center rounded-full border border-ink/6 bg-white/70 px-3 py-1 text-[11px] font-semibold text-ink/60 dark:border-white/10 dark:bg-white/10">
          {info.label}
        </span>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-4 sm:grid-cols-3 lg:grid-cols-6">
        <ForecastDetailItem
          icon={<ThermometerIcon className="h-4 w-4" />}
          label="Sensación"
          value={`${formatTemperature(day.apparentTemperatureMax)} / ${formatTemperature(day.apparentTemperatureMin)}`}
        />
        <ForecastDetailItem
          icon={<SunriseIcon className="h-4 w-4" />}
          label="Amanecer"
          value={formatClockTime(day.sunrise)}
        />
        <ForecastDetailItem
          icon={<SunsetIcon className="h-4 w-4" />}
          label="Atardecer"
          value={formatClockTime(day.sunset)}
        />
        <ForecastDetailItem
          icon={<SunIcon className="h-4 w-4" />}
          label="Índice UV"
          value={formatUvIndex(day.uvIndexMax)}
        />
        <ForecastDetailItem
          icon={<WindIcon className="h-4 w-4" />}
          label="Viento máx."
          value={`${Math.round(day.windSpeedMax)} km/h`}
        />
        <ForecastDetailItem
          icon={<DropletIcon className="h-4 w-4" />}
          label="Lluvia"
          value={`${Math.round(day.precipitationProbabilityMax)}%`}
        />
      </div>
    </div>
  )
}
