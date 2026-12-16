import { preventFocusLoss } from "@/components/city-search/helpers"
import { AlertIcon, RefreshIcon, SearchIcon } from "@/components/icons"
import { SUGGESTED_CITIES } from "@/lib/cities"
import { countryFlag } from "@/lib/format"
import type { City } from "@/types/weather"

const SEARCH_SKELETON_ITEMS = [
  "skeleton-1",
  "skeleton-2",
  "skeleton-3"
] as const

export function SuggestionPanel({
  onChoose
}: {
  readonly onChoose: (city: City) => void
}) {
  return (
    <div className="p-3.5 sm:p-4">
      <p className="px-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-ink/40">
        Explora algunas ciudades
      </p>
      <div className="mt-3 flex flex-wrap gap-2">
        {SUGGESTED_CITIES.map((city) => (
          <button
            key={city.id}
            type="button"
            onMouseDown={preventFocusLoss}
            onClick={() => onChoose(city)}
            className="inline-flex items-center gap-1.5 rounded-full border border-ink/8 bg-cream/70 px-3 py-1.5 text-[13px] font-medium text-ink/75 transition hover:border-sky-300 hover:bg-white hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 dark:border-white/10 dark:bg-white/5 dark:hover:border-sky-400/60 dark:hover:bg-white/10"
          >
            <span aria-hidden="true">{countryFlag(city.countryCode)}</span>
            {city.name}
          </button>
        ))}
      </div>
      <p className="mt-3.5 px-1 text-xs leading-relaxed text-ink/45">
        Escribe al menos 2 letras para buscar en cualquier parte del mundo.
      </p>
    </div>
  )
}

export function LoadingPanel() {
  return (
    <output className="block p-3" aria-label="Buscando ciudades">
      {SEARCH_SKELETON_ITEMS.map((item) => (
        <span
          key={item}
          className="flex animate-pulse items-center gap-3 px-2 py-2.5 motion-reduce:animate-none"
        >
          <span className="block h-10 w-10 shrink-0 rounded-xl bg-ink/6" />
          <span className="block flex-1 space-y-2">
            <span className="block h-3.5 w-1/2 rounded-full bg-ink/8" />
            <span className="block h-3 w-2/3 rounded-full bg-ink/5" />
          </span>
        </span>
      ))}
    </output>
  )
}

export function ErrorPanel({
  message,
  onRetry
}: {
  readonly message: string | null
  readonly onRetry: () => void
}) {
  return (
    <div className="p-5 text-center" role="alert">
      <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-50 text-amber-600 dark:bg-amber-400/15 dark:text-amber-300">
        <AlertIcon className="h-5 w-5" />
      </div>
      <p className="mt-3 text-sm font-semibold text-ink">
        No pudimos completar la búsqueda
      </p>
      <p className="mt-1 text-[13px] leading-relaxed text-ink/55">
        {message ?? "Revisa tu conexión e inténtalo de nuevo."}
      </p>
      <button
        type="button"
        onMouseDown={preventFocusLoss}
        onClick={onRetry}
        className="mt-4 inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2 text-xs font-semibold text-white transition hover:bg-ink/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white active:scale-95 dark:bg-sky-600 dark:hover:bg-sky-500 dark:focus-visible:ring-offset-slate-900"
      >
        <RefreshIcon className="h-3.5 w-3.5" />
        Reintentar
      </button>
    </div>
  )
}

export function EmptyPanel({ query }: { readonly query: string }) {
  return (
    <div className="p-6 text-center">
      <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-2xl bg-ink/4.5 text-ink/45">
        <SearchIcon className="h-5 w-5" />
      </div>
      <p className="mt-3 text-sm font-semibold text-ink">
        Sin resultados para “{query}”
      </p>
      <p className="mt-1 text-[13px] leading-relaxed text-ink/55">
        Revisa la ortografía o prueba con el nombre de otra ciudad cercana.
      </p>
    </div>
  )
}
