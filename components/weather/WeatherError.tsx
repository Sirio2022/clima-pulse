import { MapPinIcon, RefreshIcon } from "@/components/icons"
import { buildThemeStyle } from "@/components/weather/weather-theme-style"
import { WeatherBackdrop } from "@/components/weather/WeatherBackdrop"
import { WeatherIcon } from "@/components/WeatherIcon"
import { getCityRegion } from "@/lib/cities"
import { getWeatherTheme } from "@/lib/weather-codes"
import type { City } from "@/types/weather"

interface WeatherErrorProps {
  readonly city: City
  readonly message: string
  readonly onRetry: () => void
}

export function WeatherError({ city, message, onRetry }: WeatherErrorProps) {
  const style = buildThemeStyle(getWeatherTheme("cloudy-day"))

  return (
    <article
      role="alert"
      aria-labelledby="weather-city"
      className="weather-surface relative flex min-h-125 flex-col overflow-hidden rounded-[34px] p-6 text-white sm:p-8 lg:p-9"
      style={style}
    >
      <WeatherBackdrop />
      <div className="relative flex flex-1 flex-col">
        <div className="min-w-0">
          <p className="hero-text-shadow flex items-start gap-1.5 text-[10px] font-semibold uppercase leading-relaxed tracking-[0.18em] text-white/75 sm:items-center sm:text-[11px]">
            <MapPinIcon className="mt-px h-3.5 w-3.5 shrink-0 sm:mt-0" />
            <span>{getCityRegion(city)}</span>
          </p>
          <h2
            id="weather-city"
            className="hero-text-shadow mt-1.5 font-display text-[36px] leading-none tracking-[-0.01em] text-white sm:text-5xl"
          >
            {city.name}
          </h2>
        </div>
        <div className="flex flex-1 flex-col items-center justify-center py-8 text-center">
          <div className="flex h-20 w-20 items-center justify-center rounded-[26px] border border-white/15 bg-white/10 backdrop-blur-md">
            <WeatherIcon
              kind="cloudy"
              variant="onColor"
              animated={false}
              className="h-14 w-14"
            />
          </div>
          <h3 className="mt-5 font-display text-[30px] leading-tight text-white sm:text-4xl">
            El cielo no responde
          </h3>
          <p className="mt-2 max-w-sm text-sm leading-relaxed text-white/75">
            {message}
          </p>
          <button
            type="button"
            onClick={onRetry}
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-900 shadow-[0_16px_35px_-18px_rgba(0,0,0,0.5)] transition hover:bg-white/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 focus-visible:ring-offset-2 focus-visible:ring-offset-[#27435f] active:scale-95"
          >
            <RefreshIcon className="h-4 w-4" />
            Reintentar
          </button>
        </div>
      </div>
    </article>
  )
}
