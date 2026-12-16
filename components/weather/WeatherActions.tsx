import { HeartIcon, RefreshIcon } from "@/components/icons"

interface WeatherActionsProps {
  readonly cityName: string
  readonly isFavorite: boolean
  readonly isRefreshing: boolean
  readonly onToggleFavorite: () => void
  readonly onRefresh: () => void
}

export function WeatherActions({
  cityName,
  isFavorite,
  isRefreshing,
  onToggleFavorite,
  onRefresh
}: WeatherActionsProps) {
  return (
    <div className="flex shrink-0 items-center gap-2">
      <button
        type="button"
        onClick={onToggleFavorite}
        aria-pressed={isFavorite}
        aria-label={`Guardar ${cityName} en favoritos`}
        className={`group inline-flex h-10 items-center justify-center gap-2 rounded-full border px-3 text-sm font-semibold backdrop-blur-md transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/85 active:scale-95 sm:h-11 sm:px-4 ${
          isFavorite
            ? "border-white bg-white text-slate-900 shadow-[0_12px_28px_-14px_rgba(0,0,0,0.45)]"
            : "border-white/25 bg-white/10 text-white hover:border-white/45 hover:bg-white/20"
        }`}
      >
        <HeartIcon
          className={`h-4.5 w-4.5 transition-transform duration-300 group-hover:scale-110 ${
            isFavorite ? "text-rose-500" : ""
          }`}
          fill={isFavorite ? "currentColor" : "none"}
        />
        <span className="hidden sm:inline">
          {isFavorite ? "Guardada" : "Guardar"}
        </span>
      </button>
      <button
        type="button"
        onClick={onRefresh}
        disabled={isRefreshing}
        aria-label="Actualizar datos del clima"
        title="Actualizar datos"
        className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white backdrop-blur-md transition hover:border-white/45 hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/85 active:scale-95 disabled:cursor-wait disabled:opacity-60 sm:h-11 sm:w-11"
      >
        <RefreshIcon
          className={`h-4.5 w-4.5 ${
            isRefreshing ? "animate-spin motion-reduce:animate-none" : ""
          }`}
        />
      </button>
    </div>
  )
}
