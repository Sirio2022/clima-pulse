"use client"

import { DailyForecastSection } from "@/components/forecast/DailyForecastSection"
import { ForecastSkeleton } from "@/components/forecast/ForecastSkeleton"
import { HourlyForecast } from "@/components/forecast/HourlyForecast"
import type { WeatherData } from "@/types/weather"

interface ForecastListProps {
  readonly weather: WeatherData | null
  readonly errorMessage?: string | null
}

export function ForecastList({ weather, errorMessage }: ForecastListProps) {
  if (!weather && errorMessage) return null
  if (!weather) return <ForecastSkeleton />

  const { hourly, daily } = weather

  return (
    <section
      aria-labelledby="forecast-title"
      className="rounded-[34px] border border-white/80 bg-white/70 p-5 shadow-card backdrop-blur-xl sm:p-8 dark:border-white/10 dark:bg-slate-900/70"
    >
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-ink/45">
            Pronóstico
          </p>
          <h2
            id="forecast-title"
            className="mt-1.5 font-display text-[32px] leading-none tracking-[-0.01em] text-ink sm:text-[38px]"
          >
            Lo que viene
          </h2>
        </div>
        <span className="inline-flex items-center rounded-full border border-ink/8 bg-white/60 px-3.5 py-1.5 text-xs font-semibold text-ink/55 dark:border-white/10 dark:bg-white/10">
          7 días
        </span>
      </div>

      <HourlyForecast hourly={hourly} />

      <div className="my-7 h-px bg-ink/7" />

      <DailyForecastSection daily={daily} />
    </section>
  )
}
