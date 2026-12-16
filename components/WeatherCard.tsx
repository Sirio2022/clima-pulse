"use client"

import { AlertIcon, MapPinIcon } from "@/components/icons"
import { WeatherActions } from "@/components/weather/WeatherActions"
import { WeatherBackdrop } from "@/components/weather/WeatherBackdrop"
import { WeatherCurrent } from "@/components/weather/WeatherCurrent"
import { WeatherError } from "@/components/weather/WeatherError"
import { WeatherMetrics } from "@/components/weather/WeatherMetrics"
import { WeatherSkeleton } from "@/components/weather/WeatherSkeleton"
import { buildThemeStyle } from "@/components/weather/weather-theme-style"
import { getCityRegion } from "@/lib/cities"
import { formatClockTime, formatLongDate } from "@/lib/format"
import { getWeatherInfo, getWeatherTheme } from "@/lib/weather-codes"
import type { City, WeatherData } from "@/types/weather"

interface WeatherCardProps {
  readonly city: City
  readonly weather: WeatherData | null
  readonly errorMessage: string | null
  readonly isFavorite: boolean
  readonly isRefreshing: boolean
  readonly refreshNotice: string | null
  readonly onToggleFavorite: () => void
  readonly onRefresh: () => void
  readonly onRetry: () => void
}

export function WeatherCard({
  city,
  weather,
  errorMessage,
  isFavorite,
  isRefreshing,
  refreshNotice,
  onToggleFavorite,
  onRefresh,
  onRetry
}: WeatherCardProps) {
  if (!weather) {
    if (errorMessage) {
      return (
        <WeatherError city={city} message={errorMessage} onRetry={onRetry} />
      )
    }
    return <WeatherSkeleton city={city} />
  }

  const { current, daily } = weather
  const today = daily[0]
  const condition = getWeatherInfo(current.weatherCode, current.isDay)
  const theme = getWeatherTheme(condition.theme)
  const region = getCityRegion(city)
  const rainChance = Math.round(today?.precipitationProbabilityMax ?? 0)

  return (
    <article
      aria-labelledby="weather-city"
      aria-busy={isRefreshing}
      className="weather-surface relative flex h-full min-h-125 flex-col overflow-hidden rounded-[34px] p-6 text-white sm:p-8 lg:p-9"
      style={buildThemeStyle(theme)}
    >
      <WeatherBackdrop />

      <div className="relative flex flex-1 flex-col">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="hero-text-shadow flex items-start gap-1.5 text-[10px] font-semibold uppercase leading-relaxed tracking-[0.18em] text-white/75 sm:items-center sm:text-[11px]">
              <MapPinIcon className="mt-px h-3.5 w-3.5 shrink-0 sm:mt-0" />
              <span className="line-clamp-2">{region}</span>
            </p>
            <h2
              id="weather-city"
              className="hero-text-shadow mt-1.5 text-balance font-display text-[36px] leading-[0.95] tracking-[-0.015em] text-white sm:text-5xl lg:text-[54px]"
            >
              {city.name}
            </h2>
            <p className="hero-text-shadow mt-2.5 flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-[13px] font-medium text-white/75 sm:text-sm">
              <span>{formatLongDate(current.time)}</span>
              <span aria-hidden="true" className="text-white/40">
                ·
              </span>
              <span className="whitespace-nowrap">
                {formatClockTime(current.time)} h
              </span>
            </p>
          </div>

          <WeatherActions
            cityName={city.name}
            isFavorite={isFavorite}
            isRefreshing={isRefreshing}
            onToggleFavorite={onToggleFavorite}
            onRefresh={onRefresh}
          />
        </div>

        <WeatherCurrent
          current={current}
          condition={condition}
          theme={theme}
          today={today}
        />

        {refreshNotice ? (
          <output className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-amber-200/25 bg-amber-300/15 px-3.5 py-2.5 text-xs font-medium text-amber-50 backdrop-blur-md">
            <span className="flex min-w-0 items-start gap-2">
              <AlertIcon className="mt-px h-4 w-4 shrink-0 text-amber-200" />
              <span>{refreshNotice}</span>
            </span>
            <button
              type="button"
              onClick={onRefresh}
              className="shrink-0 rounded-full px-2.5 py-1 font-semibold text-white underline decoration-white/40 underline-offset-2 transition hover:bg-white/10 hover:decoration-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
            >
              Reintentar
            </button>
          </output>
        ) : null}

        <WeatherMetrics current={current} rainChance={rainChance} />
      </div>
    </article>
  )
}
