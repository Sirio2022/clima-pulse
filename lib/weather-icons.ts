import {
  Cloud,
  CloudDrizzle,
  CloudFog,
  CloudLightning,
  CloudMoon,
  CloudRain,
  CloudSnow,
  CloudSun,
  Moon,
  Sun,
  type LucideIcon
} from "lucide-react"
import type { WeatherIconName } from "@/lib/weather-codes"

export const WEATHER_ICONS: Readonly<Record<WeatherIconName, LucideIcon>> = {
  clear: Sun,
  "partly-cloudy": CloudSun,
  cloudy: Cloud,
  fog: CloudFog,
  drizzle: CloudDrizzle,
  rain: CloudRain,
  snow: CloudSnow,
  thunder: CloudLightning
}

export const NIGHT_WEATHER_ICONS: Readonly<
  Partial<Record<WeatherIconName, LucideIcon>>
> = {
  clear: Moon,
  "partly-cloudy": CloudMoon
}
