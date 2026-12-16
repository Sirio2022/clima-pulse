"use client"

import { HeartIcon, LockIcon, MapPinIcon, XIcon } from "@/components/icons"
import { getCityRegion, getCitySubtitle } from "@/lib/cities"
import { countryFlag } from "@/lib/format"
import type { City } from "@/types/weather"

interface FavoriteCitiesProps {
  readonly favorites: readonly City[]
  readonly activeCityId: number
  readonly onSelect: (city: City) => void
  readonly onRemove: (cityId: number) => void
}

interface FavoriteCityItemProps {
  readonly city: City
  readonly index: number
  readonly isActive: boolean
  readonly onSelect: (city: City) => void
  readonly onRemove: (cityId: number) => void
}

function getCountLabel(count: number): string {
  return count === 1 ? "1 ciudad guardada" : `${count} ciudades guardadas`
}

function FavoriteCityItem({
  city,
  index,
  isActive,
  onSelect,
  onRemove
}: FavoriteCityItemProps) {
  return (
    <li
      className="favorite-enter"
      style={{ animationDelay: `${Math.min(index, 6) * 45}ms` }}
    >
      <div
        className={`flex items-center gap-1 rounded-[20px] border p-1.5 transition-all duration-300 ${
          isActive
            ? "border-ink bg-ink text-white shadow-[0_20px_40px_-24px_rgba(20,33,43,0.8)] dark:border-sky-400/50 dark:bg-sky-600 dark:shadow-[0_20px_40px_-24px_rgba(2,132,199,0.55)]"
            : "border-ink/6 bg-white/65 text-ink hover:border-sky-300/70 hover:bg-white hover:shadow-[0_16px_30px_-24px_rgba(20,33,43,0.35)] dark:border-white/10 dark:bg-white/5 dark:hover:border-sky-400/50 dark:hover:bg-white/10 dark:hover:shadow-[0_16px_30px_-24px_rgba(0,0,0,0.6)]"
        }`}
      >
        <button
          type="button"
          onClick={() => onSelect(city)}
          aria-current={isActive ? "true" : undefined}
          className="flex min-w-0 flex-1 items-center gap-3 rounded-2xl px-2.5 py-2 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
        >
          <span
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-[21px] leading-none ${
              isActive ? "bg-white/10" : "bg-cream"
            }`}
            aria-hidden="true"
          >
            {countryFlag(city.countryCode)}
          </span>
          <span className="min-w-0 flex-1">
            <span className="block truncate text-sm font-semibold">
              {city.name}
            </span>
            <span
              className={`mt-0.5 block truncate text-xs ${
                isActive ? "text-white/60 dark:text-white/80" : "text-ink/50"
              }`}
              title={getCityRegion(city)}
            >
              {getCitySubtitle(city)}
            </span>
          </span>
        </button>
        <button
          type="button"
          onClick={() => onRemove(city.id)}
          aria-label={`Quitar ${city.name} de favoritos`}
          title="Quitar de favoritos"
          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition focus-visible:outline-none focus-visible:ring-2 active:scale-95 ${
            isActive
              ? "text-white/55 hover:bg-white/10 hover:text-white focus-visible:ring-white/70 dark:text-white/75 dark:hover:bg-white/15 dark:focus-visible:ring-white/80"
              : "text-ink/35 hover:bg-rose-50 hover:text-rose-500 focus-visible:ring-rose-300 dark:hover:bg-rose-500/15 dark:hover:text-rose-300 dark:focus-visible:ring-rose-400/70"
          }`}
        >
          <XIcon className="h-4 w-4" />
        </button>
      </div>
    </li>
  )
}

export function FavoriteCities({
  favorites,
  activeCityId,
  onSelect,
  onRemove
}: FavoriteCitiesProps) {
  const countLabel = getCountLabel(favorites.length)

  return (
    <section
      aria-labelledby="favorites-title"
      className="flex h-full flex-col rounded-[34px] border border-white/80 bg-white/70 p-6 shadow-card backdrop-blur-xl sm:p-7 dark:border-white/10 dark:bg-slate-900/70"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-ink/45">
            Tus lugares
          </p>
          <h2
            id="favorites-title"
            className="mt-1.5 font-display text-[32px] leading-none tracking-[-0.01em] text-ink sm:text-[36px]"
          >
            Favoritos
          </h2>
        </div>
        <span
          className="inline-flex h-9 min-w-9 items-center justify-center rounded-full border border-ink/8 bg-ink/3.5 px-3 text-sm font-semibold text-ink/65"
          aria-label={countLabel}
        >
          {favorites.length}
        </span>
      </div>

      {favorites.length === 0 ? (
        <div className="flex flex-1 flex-col items-center justify-center py-8 text-center sm:py-10">
          <div className="relative flex h-19 w-19 items-center justify-center rounded-[24px] bg-linear-to-br from-sky-100 via-white to-amber-100 text-ink/70 shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_18px_35px_-24px_rgba(20,33,43,0.4)] dark:from-sky-500/25 dark:via-slate-800 dark:to-amber-500/20 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_18px_35px_-24px_rgba(0,0,0,0.7)]">
            <MapPinIcon className="h-9 w-9" />
            <span className="absolute -right-2 -top-2 flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-white text-rose-500 shadow-md dark:border-slate-900 dark:bg-slate-900 dark:text-rose-400">
              <HeartIcon className="h-4 w-4" fill="currentColor" />
            </span>
          </div>
          <h3 className="mt-5 font-display text-[26px] leading-tight text-ink">
            Guarda tu primer lugar
          </h3>
          <p className="mt-2 max-w-62.5 text-sm leading-relaxed text-ink/55">
            Toca el corazón en la tarjeta del clima y aparecerá aquí para volver
            con un solo clic.
          </p>
        </div>
      ) : (
        <ul
          className="favorites-scroll mt-5 flex max-h-79.5 flex-1 flex-col gap-2 overflow-y-auto pr-1"
          aria-label="Ciudades favoritas"
        >
          {favorites.map((city, index) => (
            <FavoriteCityItem
              key={city.id}
              city={city}
              index={index}
              isActive={city.id === activeCityId}
              onSelect={onSelect}
              onRemove={onRemove}
            />
          ))}
        </ul>
      )}

      <p className="mt-auto flex items-center gap-2 pt-5 text-xs text-ink/45">
        <LockIcon className="h-3.5 w-3.5 shrink-0" />
        Se guardan solo en este dispositivo.
      </p>
    </section>
  )
}
