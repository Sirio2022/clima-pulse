import { FavoriteCities } from "@/components/FavoriteCities"
import { ForecastList } from "@/components/ForecastList"
import { WeatherCard } from "@/components/WeatherCard"
import type { City, WeatherData } from "@/types/weather"

interface WeatherOverviewProps {
  readonly city: City
  readonly weather: WeatherData | null
  readonly errorMessage: string | null
  readonly favorites: readonly City[]
  readonly isFavorite: boolean
  readonly isRefreshing: boolean
  readonly refreshNotice: string | null
  readonly onSelectCity: (city: City) => void
  readonly onToggleFavorite: () => void
  readonly onRefresh: () => void
  readonly onRetry: () => void
  readonly onRemoveFavorite: (cityId: number) => void
}

export function WeatherOverview({
  city,
  weather,
  errorMessage,
  favorites,
  isFavorite,
  isRefreshing,
  refreshNotice,
  onSelectCity,
  onToggleFavorite,
  onRefresh,
  onRetry,
  onRemoveFavorite
}: WeatherOverviewProps) {
  const forecastKey = weather
    ? `${city.id}-${weather.current.time}`
    : `pending-${city.id}`

  return (
    <section
      aria-label="Clima actual y pronóstico"
      className="relative z-10 grid grid-cols-1 gap-5 lg:grid-cols-12"
    >
      <div className="min-w-0 lg:col-span-8">
        <WeatherCard
          city={city}
          weather={weather}
          errorMessage={errorMessage}
          isFavorite={isFavorite}
          isRefreshing={isRefreshing}
          refreshNotice={refreshNotice}
          onToggleFavorite={onToggleFavorite}
          onRefresh={onRefresh}
          onRetry={onRetry}
        />
      </div>

      <aside className="min-w-0 lg:col-span-4">
        <FavoriteCities
          favorites={favorites}
          activeCityId={city.id}
          onSelect={onSelectCity}
          onRemove={onRemoveFavorite}
        />
      </aside>

      <div className="min-w-0 lg:col-span-12" key={forecastKey}>
        <ForecastList weather={weather} errorMessage={errorMessage} />
      </div>
    </section>
  )
}
