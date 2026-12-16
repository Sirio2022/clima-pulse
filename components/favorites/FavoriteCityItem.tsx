import { XIcon } from "@/components/icons"
import { getCityRegion, getCitySubtitle } from "@/lib/cities"
import { countryFlag } from "@/lib/format"
import type { City } from "@/types/weather"

interface FavoriteCityItemProps {
  readonly city: City
  readonly index: number
  readonly isActive: boolean
  readonly onSelect: (city: City) => void
  readonly onRemove: (cityId: number) => void
}

export function FavoriteCityItem({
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
