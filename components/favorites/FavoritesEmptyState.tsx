import { HeartIcon, MapPinIcon } from "@/components/icons"

export function FavoritesEmptyState() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center py-8 text-center sm:py-10">
      <div className="relative flex h-19 w-19 items-center justify-center rounded-3xl bg-linear-to-br from-sky-100 via-white to-amber-100 text-ink/70 shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_18px_35px_-24px_rgba(20,33,43,0.4)] dark:from-sky-500/25 dark:via-slate-800 dark:to-amber-500/20 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_18px_35px_-24px_rgba(0,0,0,0.7)]">
        <MapPinIcon className="h-9 w-9" />
        <span className="absolute -right-2 -top-2 flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-white text-rose-500 shadow-md dark:border-slate-900 dark:bg-slate-900 dark:text-rose-400">
          <HeartIcon className="h-4 w-4" fill="currentColor" />
        </span>
      </div>
      <h3 className="mt-5 font-display text-[26px] leading-tight text-ink">
        Guarda tu primer lugar
      </h3>
      <p className="mt-2 max-w-62.5 text-sm leading-relaxed text-ink/55">
        Toca el corazón en la tarjeta del clima y aparecerá aquí para volver con
        un solo clic.
      </p>
    </div>
  )
}
