const FORECAST_SKELETON_HOURS = [
  "hour-1",
  "hour-2",
  "hour-3",
  "hour-4",
  "hour-5",
  "hour-6",
  "hour-7",
  "hour-8"
] as const

const FORECAST_SKELETON_DAYS = [
  "day-1",
  "day-2",
  "day-3",
  "day-4",
  "day-5",
  "day-6",
  "day-7"
] as const

export function ForecastSkeleton() {
  return (
    <section
      aria-busy="true"
      aria-label="Cargando pronóstico"
      className="rounded-[34px] border border-white/80 bg-white/70 p-5 shadow-card backdrop-blur-xl sm:p-8 dark:border-white/10 dark:bg-slate-900/70"
    >
      <div className="flex items-end justify-between gap-4">
        <div className="space-y-3">
          <div className="h-3 w-20 rounded-full bg-ink/8" />
          <div className="h-8 w-48 max-w-[70vw] rounded-full bg-ink/8" />
        </div>
        <div className="h-7 w-20 rounded-full bg-ink/6" />
      </div>
      <div className="mt-8 flex gap-2 overflow-hidden">
        {FORECAST_SKELETON_HOURS.map((item) => (
          <div
            key={item}
            className="h-33 min-w-20 flex-1 animate-pulse rounded-[20px] bg-ink/5.5 motion-reduce:animate-none"
          />
        ))}
      </div>
      <div className="my-7 h-px bg-ink/7" />
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-7">
        {FORECAST_SKELETON_DAYS.map((item) => (
          <div
            key={item}
            className="h-38 animate-pulse rounded-[22px] bg-ink/5.5 motion-reduce:animate-none"
          />
        ))}
      </div>
    </section>
  )
}
