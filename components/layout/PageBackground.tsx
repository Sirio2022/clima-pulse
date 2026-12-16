import type { WeatherTheme } from "@/lib/weather-codes"
import type { CSSProperties } from "react"

interface PageBackgroundProps {
  readonly theme: WeatherTheme
}

interface OrbStyle extends CSSProperties {
  readonly "--orb-color": string
}

function buildOrbStyle(color: string): OrbStyle {
  return { "--orb-color": color }
}

export function PageBackground({ theme }: PageBackgroundProps) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div
        className="ambient-orb -right-28 -top-32 size-115 opacity-70 sm:-right-24 sm:size-140"
        style={buildOrbStyle(theme.orbPrimary)}
      />
      <div
        className="ambient-orb -left-36 top-[46%] size-95 opacity-50 sm:-left-28 sm:size-115"
        style={buildOrbStyle(theme.orbSecondary)}
      />
      <div className="dot-grid absolute right-0 top-0 h-115 w-155" />
    </div>
  )
}
