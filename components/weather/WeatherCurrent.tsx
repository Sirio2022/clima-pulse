import { WeatherIcon } from "@/components/WeatherIcon"
import { formatTemperature, roundTemperature } from "@/lib/format"
import type { WeatherCondition, WeatherTheme } from "@/lib/weather-codes"
import type { CurrentWeather, DailyForecast } from "@/types/weather"

interface WeatherCurrentProps {
  readonly current: CurrentWeather
  readonly condition: WeatherCondition
  readonly theme: WeatherTheme
  readonly today: DailyForecast | undefined
}

export function WeatherCurrent({
  current,
  condition,
  theme,
  today
}: WeatherCurrentProps) {
  const temperature = roundTemperature(current.temperature)

  return (
    <div className="mt-6 flex flex-1 items-center justify-between gap-2 sm:mt-8">
      <div className="min-w-0">
        <p className="hero-text-shadow font-display text-[92px] leading-[0.8] tracking-[-0.035em] text-white sm:text-[128px] lg:text-[148px]">
          <span className="sr-only">
            Temperatura actual: {temperature} grados Celsius.
          </span>
          <span aria-hidden="true">
            {temperature}
            <span className="ml-0.5 inline-block align-top text-[0.46em] leading-none tracking-normal">
              °
            </span>
          </span>
        </p>
        <div className="mt-5 sm:mt-6">
          <p className="hero-text-shadow text-lg font-semibold leading-tight text-white sm:text-xl">
            {condition.label}
          </p>
          <p className="hero-text-shadow mt-1.5 text-[13px] font-medium leading-relaxed text-white/80 sm:text-sm">
            Sensación de {formatTemperature(current.apparentTemperature)}
            {today
              ? ` · Máx ${formatTemperature(today.temperatureMax)} / Mín ${formatTemperature(today.temperatureMin)}`
              : ""}
          </p>
        </div>
      </div>

      <div className="relative flex shrink-0 items-center justify-center">
        <div
          aria-hidden="true"
          className="absolute h-40 w-40 rounded-full sm:h-56 sm:w-56"
          style={{
            background: `radial-gradient(circle, ${theme.glow} 0%, transparent 68%)`
          }}
        />
        <div
          aria-hidden="true"
          className="absolute bottom-0 h-16 w-36 rounded-full sm:h-20 sm:w-56"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(6, 18, 38, 0.28) 0%, transparent 70%)"
          }}
        />
        <WeatherIcon
          kind={condition.icon}
          isDay={current.isDay}
          variant="onColor"
          className="wx-float relative h-32 w-32 sm:h-48 sm:w-48 lg:h-56 lg:w-56"
        />
      </div>
    </div>
  )
}
