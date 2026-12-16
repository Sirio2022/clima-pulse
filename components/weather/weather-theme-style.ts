import type { WeatherTheme } from "@/lib/weather-codes"
import type { CSSProperties } from "react"

export interface WeatherThemeStyle extends CSSProperties {
  readonly "--wx-from": string
  readonly "--wx-via": string
  readonly "--wx-to": string
  readonly "--wx-glow": string
  readonly "--wx-shadow": string
}

export function buildThemeStyle(theme: WeatherTheme): WeatherThemeStyle {
  return {
    "--wx-from": theme.from,
    "--wx-via": theme.via,
    "--wx-to": theme.to,
    "--wx-glow": theme.glow,
    "--wx-shadow": theme.shadow
  }
}
