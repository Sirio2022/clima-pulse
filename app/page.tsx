"use client"

import { CitySearch } from "@/components/CitySearch"
import { FavoriteCities } from "@/components/FavoriteCities"
import { ForecastList } from "@/components/ForecastList"
import { WeatherCard } from "@/components/WeatherCard"
import {
  ArrowUpRightIcon,
  MoonIcon,
  PulseLogo,
  SunIcon
} from "@/components/icons"
import { ApiClientError, fetchWeather } from "@/lib/api-client"
import { DEFAULT_CITY, cityKey } from "@/lib/cities"
import { removeFavorite, toggleFavorite, useFavorites } from "@/lib/favorites"
import { toggleTheme, useTheme } from "@/lib/theme"
import {
  getWeatherInfo,
  getWeatherTheme,
  type WeatherTheme
} from "@/lib/weather-codes"
import type { City, WeatherData } from "@/types/weather"
import Link from "next/link"
import { useEffect, useState } from "react"

type WeatherState =
  | { readonly status: "loading"; readonly key: string }
  | {
      readonly status: "success"
      readonly key: string
      readonly data: WeatherData
      readonly refreshing: boolean
      readonly notice?: string
    }
  | { readonly status: "error"; readonly key: string; readonly message: string }

const WEATHER_ERROR_FALLBACK =
  "No pudimos obtener el pronóstico. Revisa tu conexión e inténtalo de nuevo."

function getErrorMessage(error: unknown): string {
  return error instanceof ApiClientError
    ? error.message
    : WEATHER_ERROR_FALLBACK
}

function getPageTheme(
  weather: WeatherData | null,
  errorMessage: string | null
): WeatherTheme {
  if (weather) {
    const condition = getWeatherInfo(
      weather.current.weatherCode,
      weather.current.isDay
    )
    return getWeatherTheme(condition.theme)
  }
  return getWeatherTheme(errorMessage ? "cloudy-day" : "clear-day")
}

function PageBackground({ theme }: { readonly theme: WeatherTheme }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div
        className="ambient-orb -right-28 -top-32 size-115 opacity-55 sm:-right-24 sm:size-140"
        style={{ backgroundColor: theme.orbPrimary }}
      />
      <div
        className="ambient-orb -left-36 top-[46%] size-95 opacity-40 sm:-left-28 sm:size-115"
        style={{ backgroundColor: theme.orbSecondary }}
      />
      <div className="dot-grid absolute right-0 top-0 h-115 w-155" />
    </div>
  )
}

function ThemeToggle() {
  const theme = useTheme()
  const isDark = theme === "dark"
  const label = isDark ? "Cambiar a modo claro" : "Cambiar a modo oscuro"

  return (
    <button
      type="button"
      onClick={() => {
        toggleTheme()
      }}
      aria-label={label}
      title={label}
      className="inline-flex h-9 shrink-0 items-center justify-center gap-2 rounded-full border border-white/80 bg-white/60 px-3 text-[11px] font-semibold text-ink/70 shadow-sm backdrop-blur-md transition hover:border-sky-300 hover:bg-white hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2 focus-visible:ring-offset-cream active:scale-95 sm:h-10 sm:px-3.5 sm:text-xs dark:border-white/10 dark:bg-white/5 dark:hover:border-sky-400/50 dark:hover:bg-white/10"
    >
      {isDark ? (
        <SunIcon className="h-4 w-4" />
      ) : (
        <MoonIcon className="h-4 w-4" />
      )}
      <span className="hidden sm:inline">{isDark ? "Modo claro" : "Modo oscuro"}</span>
    </button>
  )
}

function SiteHeader() {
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
        <ThemeToggle />
      </div>
    </header>
  )
}

function HeroSection({
  onSelectCity
}: {
  readonly onSelectCity: (city: City) => void
}) {
  return (
    <section className="relative z-30 pb-8 pt-3 sm:pb-10 sm:pt-7 lg:pt-9">
      <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
        <div className="max-w-2xl">
          <p className="flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-ink/45">
            <span className="h-px w-8 bg-ink/25" aria-hidden="true" />
            {"Tu clima, al instante"}
          </p>
          <h1 className="mt-4 font-display text-[36px] leading-[0.97] tracking-[-0.02em] text-ink min-[400px]:text-[42px] sm:text-[58px] lg:text-[68px]">
            <span className="block">El pulso del cielo,</span>
            <span className="block italic text-[#1b66c9] dark:text-sky-300">
              donde estés.
            </span>
          </h1>
          <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-ink/60 sm:text-base">
            Busca cualquier ciudad del mundo, consulta su clima al momento y
            guarda tus lugares favoritos para tenerlos siempre a mano.
          </p>
        </div>
        <CitySearch onSelectCity={onSelectCity} />
      </div>
    </section>
  )
}

function SiteFooter() {
  return (
    <footer className="mx-auto w-full max-w-6xl px-4 pb-8 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-3 border-t border-ink/10 pt-6 text-xs text-ink/50 sm:flex-row sm:items-center sm:justify-between">
        <p>
          {"Clima Pulse"}
          <span className="mx-1.5 text-ink/25">·</span>
          {"El cielo, a tiempo."}
        </p>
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
            <ArrowUpRightIcon className="size-3" />
          </a>
        </p>
      </div>
    </footer>
  )
}

export default function HomePage() {
  const [city, setCity] = useState<City>(DEFAULT_CITY)
  const [requestVersion, setRequestVersion] = useState(0)
  const [state, setState] = useState<WeatherState>(() => ({
    status: "loading",
    key: cityKey(DEFAULT_CITY)
  }))

  const favorites = useFavorites()
  const activeKey = cityKey(city)
  const isCurrentCity = state.key === activeKey
  const weather =
    isCurrentCity && state.status === "success" ? state.data : null
  const errorMessage =
    isCurrentCity && state.status === "error" ? state.message : null
  const isRefreshing =
    isCurrentCity && state.status === "success" && state.refreshing
  const refreshNotice =
    isCurrentCity && state.status === "success" ? (state.notice ?? null) : null
  const isFavorite = favorites.some((favorite) => favorite.id === city.id)

  useEffect(() => {
    const controller = new AbortController()
    const key = cityKey(city)

    const loadWeather = async () => {
      try {
        const data = await fetchWeather(
          city.latitude,
          city.longitude,
          controller.signal
        )
        if (controller.signal.aborted) return
        setState((previous) =>
          previous.key === key
            ? { status: "success", key, data, refreshing: false }
            : previous
        )
      } catch (error: unknown) {
        if (controller.signal.aborted) return
        const message = getErrorMessage(error)
        setState((previous) => {
          if (previous.status === "success" && previous.key === key) {
            return { ...previous, refreshing: false, notice: message }
          }
          return { status: "error", key, message }
        })
      }
    }

    void loadWeather()

    return () => controller.abort()
  }, [city, requestVersion])

  const theme = getPageTheme(weather, errorMessage)

  const handleSelectCity = (nextCity: City) => {
    const nextKey = cityKey(nextCity)
    if (nextKey === activeKey) return
    setCity(nextCity)
    setState({ status: "loading", key: nextKey })
    setRequestVersion((version) => version + 1)
  }

  const handleToggleFavorite = () => {
    toggleFavorite(city)
  }

  const handleRetry = () => {
    setState({ status: "loading", key: activeKey })
    setRequestVersion((version) => version + 1)
  }

  const handleRefresh = () => {
    if (isRefreshing || !weather) return
    setState((previous) =>
      previous.status === "success"
        ? { ...previous, refreshing: true, notice: undefined }
        : previous
    )
    setRequestVersion((version) => version + 1)
  }

  const forecastKey = weather
    ? `${city.id}-${weather.current.time}`
    : `pending-${city.id}`

  return (
    <div className="relative min-h-screen overflow-x-clip bg-cream text-ink">
      <PageBackground theme={theme} />

      <div className="relative z-10 flex min-h-screen flex-col">
        <SiteHeader />

        <main className="mx-auto w-full max-w-6xl flex-1 px-4 pb-12 sm:px-6 sm:pb-16 lg:px-8">
          <HeroSection onSelectCity={handleSelectCity} />

          <section
            aria-label="Clima actual y pronóstico"
            className="relative z-10 grid grid-cols-1 gap-5 lg:grid-cols-12"
          >
            <div className="min-w-0 lg:col-span-8">
              <WeatherCard
                city={city}
                weather={weather}
                errorMessage={errorMessage}
                isFavorite={isFavorite}
                isRefreshing={isRefreshing}
                refreshNotice={refreshNotice}
                onToggleFavorite={handleToggleFavorite}
                onRefresh={handleRefresh}
                onRetry={handleRetry}
              />
            </div>

            <aside className="min-w-0 lg:col-span-4">
              <FavoriteCities
                favorites={favorites}
                activeCityId={city.id}
                onSelect={handleSelectCity}
                onRemove={removeFavorite}
              />
            </aside>

            <div className="min-w-0 lg:col-span-12" key={forecastKey}>
              <ForecastList weather={weather} errorMessage={errorMessage} />
            </div>
          </section>
        </main>

        <SiteFooter />
      </div>
    </div>
  )
}
