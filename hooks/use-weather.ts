"use client"

import { ApiClientError, fetchWeather } from "@/lib/api-client"
import { DEFAULT_CITY, cityKey } from "@/lib/cities"
import {
  getWeatherInfo,
  getWeatherTheme,
  type WeatherTheme
} from "@/lib/weather-codes"
import type { City, WeatherData } from "@/types/weather"
import { useEffect, useState } from "react"

type WeatherState =
  | { readonly status: "loading"; readonly key: string }
  | {
      readonly status: "success"
      readonly key: string
      readonly data: WeatherData
      readonly refreshing: boolean
      readonly notice?: string
    }
  | { readonly status: "error"; readonly key: string; readonly message: string }

const WEATHER_ERROR_FALLBACK =
  "No pudimos obtener el pronóstico. Revisa tu conexión e inténtalo de nuevo."

function getErrorMessage(error: unknown): string {
  return error instanceof ApiClientError
    ? error.message
    : WEATHER_ERROR_FALLBACK
}

function getPageTheme(
  weather: WeatherData | null,
  errorMessage: string | null
): WeatherTheme {
  if (weather) {
    const condition = getWeatherInfo(
      weather.current.weatherCode,
      weather.current.isDay
    )
    return getWeatherTheme(condition.theme)
  }
  return getWeatherTheme(errorMessage ? "cloudy-day" : "clear-day")
}

export interface WeatherController {
  readonly city: City
  readonly weather: WeatherData | null
  readonly errorMessage: string | null
  readonly isRefreshing: boolean
  readonly refreshNotice: string | null
  readonly theme: WeatherTheme
  readonly selectCity: (nextCity: City) => void
  readonly refresh: () => void
  readonly retry: () => void
}

export function useWeather(): WeatherController {
  const [city, setCity] = useState<City>(DEFAULT_CITY)
  const [requestVersion, setRequestVersion] = useState(0)
  const [state, setState] = useState<WeatherState>(() => ({
    status: "loading",
    key: cityKey(DEFAULT_CITY)
  }))

  const activeKey = cityKey(city)
  const isCurrentCity = state.key === activeKey
  const weather =
    isCurrentCity && state.status === "success" ? state.data : null
  const errorMessage =
    isCurrentCity && state.status === "error" ? state.message : null
  const isRefreshing =
    isCurrentCity && state.status === "success" && state.refreshing
  const refreshNotice =
    isCurrentCity && state.status === "success" ? (state.notice ?? null) : null

  useEffect(() => {
    const controller = new AbortController()
    const key = cityKey(city)

    const loadWeather = async () => {
      try {
        const data = await fetchWeather(
          city.latitude,
          city.longitude,
          controller.signal
        )
        if (controller.signal.aborted) return
        setState((previous) =>
          previous.key === key
            ? { status: "success", key, data, refreshing: false }
            : previous
        )
      } catch (error: unknown) {
        if (controller.signal.aborted) return
        const message = getErrorMessage(error)
        setState((previous) => {
          if (previous.status === "success" && previous.key === key) {
            return { ...previous, refreshing: false, notice: message }
          }
          return { status: "error", key, message }
        })
      }
    }

    void loadWeather()

    return () => controller.abort()
  }, [city, requestVersion])

  const theme = getPageTheme(weather, errorMessage)

  const selectCity = (nextCity: City) => {
    const nextKey = cityKey(nextCity)
    if (nextKey === activeKey) return
    setCity(nextCity)
    setState({ status: "loading", key: nextKey })
    setRequestVersion((version) => version + 1)
  }

  const retry = () => {
    setState({ status: "loading", key: activeKey })
    setRequestVersion((version) => version + 1)
  }

  const refresh = () => {
    if (isRefreshing || !weather) return
    setState((previous) =>
      previous.status === "success"
        ? { ...previous, refreshing: true, notice: undefined }
        : previous
    )
    setRequestVersion((version) => version + 1)
  }

  return {
    city,
    weather,
    errorMessage,
    isRefreshing,
    refreshNotice,
    theme,
    selectCity,
    refresh,
    retry
  }
}
