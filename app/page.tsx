"use client"

import { HeroSection } from "@/components/home/HeroSection"
import { WeatherOverview } from "@/components/home/WeatherOverview"
import { PageBackground } from "@/components/layout/PageBackground"
import { SiteFooter } from "@/components/layout/SiteFooter"
import { SiteHeader } from "@/components/layout/SiteHeader"
import { useWeather } from "@/hooks/use-weather"
import { removeFavorite, toggleFavorite, useFavorites } from "@/lib/favorites"

export default function HomePage() {
  const favorites = useFavorites()
  const {
    city,
    weather,
    errorMessage,
    isRefreshing,
    refreshNotice,
    theme,
    selectCity,
    refresh,
    retry
  } = useWeather()

  const isFavorite = favorites.some((favorite) => favorite.id === city.id)

  return (
    <div className="relative min-h-screen overflow-x-clip bg-cream text-ink">
      <PageBackground theme={theme} />

      <div className="relative z-10 flex min-h-screen flex-col">
        <SiteHeader />

        <main
          id="main"
          tabIndex={-1}
          className="mx-auto w-full max-w-6xl flex-1 px-4 pb-12 focus:outline-none sm:px-6 sm:pb-16 lg:px-8"
        >
          <HeroSection onSelectCity={selectCity} />
          <WeatherOverview
            city={city}
            weather={weather}
            errorMessage={errorMessage}
            favorites={favorites}
            isFavorite={isFavorite}
            isRefreshing={isRefreshing}
            refreshNotice={refreshNotice}
            onSelectCity={selectCity}
            onToggleFavorite={() => toggleFavorite(city)}
            onRefresh={refresh}
            onRetry={retry}
            onRemoveFavorite={removeFavorite}
          />
        </main>

        <SiteFooter />
      </div>
    </div>
  )
}
