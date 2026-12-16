import { DailyForecastSectionHeader } from "@/components/forecast/DailyForecastSectionHeader"
import { DayDetails } from "@/components/forecast/DayDetails"
import { DayForecastCard } from "@/components/forecast/DayForecastCard"
import { useTheme } from "@/lib/theme"
import type { DailyForecast } from "@/types/weather"
import { useState } from "react"

interface DailyForecastSectionProps {
  readonly daily: readonly DailyForecast[]
}

export function DailyForecastSection({ daily }: DailyForecastSectionProps) {
  const [selectedIndex, setSelectedIndex] = useState(0)
  const isDark = useTheme() === "dark"
  const activeIndex = Math.min(selectedIndex, Math.max(daily.length - 1, 0))
  const selectedDay = daily[activeIndex]

  return (
    <>
      <DailyForecastSectionHeader />

      <div
        role="group"
        aria-label="Pronóstico diario"
        className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-7"
      >
        {daily.map((day, index) => (
          <DayForecastCard
            key={day.date}
            day={day}
            index={index}
            totalDays={daily.length}
            isSelected={index === activeIndex}
            isDark={isDark}
            onSelect={() => setSelectedIndex(index)}
          />
        ))}
      </div>

      {selectedDay ? <DayDetails day={selectedDay} /> : null}
    </>
  )
}
