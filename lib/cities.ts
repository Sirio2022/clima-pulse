import type { City } from "@/types/weather"

export const DEFAULT_CITY: City = {
  id: 3117735,
  name: "Madrid",
  latitude: 40.4165,
  longitude: -3.70256,
  country: "España",
  countryCode: "ES",
  admin1: "Comunidad de Madrid",
  timezone: "Europe/Madrid"
}

export const SUGGESTED_CITIES: readonly City[] = [
  DEFAULT_CITY,
  {
    id: 3530597,
    name: "Ciudad de México",
    latitude: 19.42847,
    longitude: -99.12766,
    country: "México",
    countryCode: "MX",
    admin1: "Ciudad de México",
    timezone: "America/Mexico_City"
  },
  {
    id: 3435910,
    name: "Buenos Aires",
    latitude: -34.61315,
    longitude: -58.37723,
    country: "Argentina",
    countryCode: "AR",
    admin1: "Ciudad Autónoma de Buenos Aires",
    timezone: "America/Argentina/Buenos_Aires"
  },
  {
    id: 3688689,
    name: "Bogotá",
    latitude: 4.60971,
    longitude: -74.08175,
    country: "Colombia",
    countryCode: "CO",
    admin1: "Bogotá D.C.",
    timezone: "America/Bogota"
  },
  {
    id: 3128760,
    name: "Barcelona",
    latitude: 41.38879,
    longitude: 2.15899,
    country: "España",
    countryCode: "ES",
    admin1: "Comunidad Autónoma de Cataluña",
    timezone: "Europe/Madrid"
  },
  {
    id: 1850147,
    name: "Tokio",
    latitude: 35.6895,
    longitude: 139.69171,
    country: "Japón",
    countryCode: "JP",
    admin1: "Tokio",
    timezone: "Asia/Tokyo"
  }
]

/** Identificador estable para comparar ciudades y como key de React. */
export function cityKey(
  city: Pick<City, "id" | "latitude" | "longitude">
): string {
  return `${city.id}:${city.latitude.toFixed(3)},${city.longitude.toFixed(3)}`
}

/** Etiqueta legible de región, sin repetir el nombre de la ciudad. */
export function getCityRegion(city: City): string {
  const parts: string[] = []
  if (
    city.admin1 &&
    city.admin1.toLocaleLowerCase("es") !== city.name.toLocaleLowerCase("es")
  ) {
    parts.push(city.admin1)
  }
  if (city.country) parts.push(city.country)
  return parts.join(", ") || city.timezone || "Ubicación"
}

/** Región corta para listas compactas (la bandera ya indica el país). */
export function getCitySubtitle(city: City): string {
  if (
    city.admin1 &&
    city.admin1.toLocaleLowerCase("es") !== city.name.toLocaleLowerCase("es")
  ) {
    return city.admin1
  }
  return city.country || city.timezone || "Ubicación"
}
