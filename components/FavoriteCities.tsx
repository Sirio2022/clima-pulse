"use client"

import { FavoriteCityItem } from "@/components/favorites/FavoriteCityItem"
import { FavoritesEmptyState } from "@/components/favorites/FavoritesEmptyState"
import { LockIcon } from "@/components/icons"
import type { City } from "@/types/weather"

interface FavoriteCitiesProps {
  readonly favorites: readonly City[]
  readonly activeCityId: number
  readonly onSelect: (city: City) => void
  readonly onRemove: (cityId: number) => void
}

function getCountLabel(count: number): string {
  return count === 1 ? "1 ciudad guardada" : `${count} ciudades guardadas`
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
        <span className="inline-flex h-9 min-w-9 items-center justify-center rounded-full border border-ink/8 bg-ink/3.5 px-3 text-sm font-semibold text-ink/65">
          <span aria-hidden="true">{favorites.length}</span>
          <span className="sr-only">{countLabel}</span>
        </span>
      </div>

      {favorites.length === 0 ? (
        <FavoritesEmptyState />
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
