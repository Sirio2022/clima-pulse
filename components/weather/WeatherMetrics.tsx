import {
  CloudRainIcon,
  DropletIcon,
  GaugeIcon,
  WindIcon
} from "@/components/icons"
import { MetricTile } from "@/components/weather/MetricTile"
import { getWindDirectionLabel } from "@/lib/format"
import type { CurrentWeather } from "@/types/weather"

interface WeatherMetricsProps {
  readonly current: CurrentWeather
  readonly rainChance: number
}

export function WeatherMetrics({ current, rainChance }: WeatherMetricsProps) {
  return (
    <div className="mt-6 grid grid-cols-2 gap-2.5 sm:mt-7 sm:grid-cols-4">
      <MetricTile
        icon={<GaugeIcon className="h-3.5 w-3.5" />}
        label="Presión"
        value={`${Math.round(current.surfacePressure)} hPa`}
        detail="Superficie"
      />
      <MetricTile
        icon={<DropletIcon className="h-3.5 w-3.5" />}
        label="Humedad"
        value={`${Math.round(current.relativeHumidity)}%`}
        detail={`Nubes ${Math.round(current.cloudCover)}%`}
      />
      <MetricTile
        icon={<WindIcon className="h-3.5 w-3.5" />}
        label={`Viento ${getWindDirectionLabel(current.windDirection)}`}
        value={`${Math.round(current.windSpeed)} km/h`}
        detail={`Rachas ${Math.round(current.windGusts)} km/h`}
      />
      <MetricTile
        icon={<CloudRainIcon className="h-3.5 w-3.5" />}
        label="Lluvia"
        value={`${rainChance}%`}
        detail="Prob. hoy"
      />
    </div>
  )
}
