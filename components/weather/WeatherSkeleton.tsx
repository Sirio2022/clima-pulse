import { WeatherBackdrop } from "@/components/weather/WeatherBackdrop"
import { buildThemeStyle } from "@/components/weather/weather-theme-style"
import { getWeatherTheme } from "@/lib/weather-codes"
import type { City } from "@/types/weather"

const WEATHER_SKELETON_TILES = ["tile-1", "tile-2", "tile-3", "tile-4"] as const

export function WeatherSkeleton({ city }: { readonly city: City }) {
  const style = buildThemeStyle(getWeatherTheme("clear-day"))

  return (
    <article
      aria-busy="true"
      aria-live="polite"
      className="weather-surface relative flex min-h-125 flex-col overflow-hidden rounded-[34px] p-6 text-white sm:p-8 lg:p-9"
      style={style}
    >
      <output className="sr-only">Cargando el clima de {city.name}…</output>
      <WeatherBackdrop />
      <div className="relative flex flex-1 flex-col">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0 flex-1 space-y-3">
            <div className="h-3 w-36 rounded-full bg-white/15" />
            <div className="h-10 w-52 max-w-[80%] animate-pulse rounded-2xl bg-white/15 motion-reduce:animate-none sm:h-12 sm:w-64" />
            <div className="h-3.5 w-44 rounded-full bg-white/10" />
          </div>
          <div className="flex gap-2">
            <div className="h-10 w-10 animate-pulse rounded-full bg-white/10 motion-reduce:animate-none sm:h-11 sm:w-24" />
            <div className="h-10 w-10 animate-pulse rounded-full bg-white/10 motion-reduce:animate-none sm:h-11 sm:w-11" />
          </div>
        </div>
        <div className="mt-8 flex flex-1 items-center justify-between gap-4">
          <div className="space-y-4">
            <div className="h-24 w-40 animate-pulse rounded-3xl bg-white/15 motion-reduce:animate-none sm:h-32 sm:w-56" />
            <div className="h-4 w-36 rounded-full bg-white/15" />
            <div className="h-3 w-48 max-w-full rounded-full bg-white/10" />
          </div>
          <div className="h-28 w-28 shrink-0 animate-pulse rounded-full bg-white/10 motion-reduce:animate-none sm:h-44 sm:w-44" />
        </div>
        <div className="mt-7 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          {WEATHER_SKELETON_TILES.map((item) => (
            <div
              key={item}
              className="h-22 animate-pulse rounded-2xl border border-white/10 bg-white/8 motion-reduce:animate-none"
            />
          ))}
        </div>
      </div>
    </article>
  )
}
