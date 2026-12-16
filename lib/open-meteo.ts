import { isFiniteNumber, isRecord } from "@/lib/guards";
import type {
  City,
  CurrentWeather,
  DailyForecast,
  HourlyForecast,
  WeatherData,
} from "@/types/weather";

const GEOCODING_URL = "https://geocoding-api.open-meteo.com/v1/search";
const FORECAST_URL = "https://api.open-meteo.com/v1/forecast";
const REQUEST_TIMEOUT_MS = 9_000;
const GEOCODING_RESULTS = 8;
const FORECAST_DAYS = 7;
const HOURLY_POINTS = 24;

const CURRENT_FIELDS = [
  "temperature_2m",
  "relative_humidity_2m",
  "apparent_temperature",
  "is_day",
  "precipitation",
  "weather_code",
  "cloud_cover",
  "surface_pressure",
  "wind_speed_10m",
  "wind_direction_10m",
  "wind_gusts_10m",
] as const;

const HOURLY_FIELDS = [
  "temperature_2m",
  "precipitation_probability",
  "weather_code",
  "is_day",
] as const;

const DAILY_FIELDS = [
  "weather_code",
  "temperature_2m_max",
  "temperature_2m_min",
  "apparent_temperature_max",
  "apparent_temperature_min",
  "sunrise",
  "sunset",
  "precipitation_probability_max",
  "uv_index_max",
  "wind_speed_10m_max",
] as const;

export class OpenMeteoError extends Error {
  readonly status: number;

  constructor(message: string, status = 502) {
    super(message);
    this.name = "OpenMeteoError";
    this.status = status;
  }
}

interface RawGeocodePlace {
  id?: unknown;
  name?: unknown;
  latitude?: unknown;
  longitude?: unknown;
  country?: unknown;
  country_code?: unknown;
  admin1?: unknown;
  timezone?: unknown;
}

interface RawGeocodeResponse {
  results?: RawGeocodePlace[];
}

interface RawForecastResponse {
  latitude?: unknown;
  longitude?: unknown;
  timezone?: unknown;
  timezone_abbreviation?: unknown;
  utc_offset_seconds?: unknown;
  elevation?: unknown;
  current?: Record<string, unknown>;
  hourly?: {
    time?: unknown;
    temperature_2m?: unknown;
    precipitation_probability?: unknown;
    weather_code?: unknown;
    is_day?: unknown;
  };
  daily?: {
    time?: unknown;
    weather_code?: unknown;
    temperature_2m_max?: unknown;
    temperature_2m_min?: unknown;
    apparent_temperature_max?: unknown;
    apparent_temperature_min?: unknown;
    sunrise?: unknown;
    sunset?: unknown;
    precipitation_probability_max?: unknown;
    uv_index_max?: unknown;
    wind_speed_10m_max?: unknown;
  };
}

function numberOr(value: unknown, fallback = 0): number {
  return isFiniteNumber(value) ? value : fallback;
}

function stringOr(value: unknown, fallback = ""): string {
  return typeof value === "string" ? value : fallback;
}

function numberAt(values: unknown, index: number): number | null {
  if (!Array.isArray(values)) return null;
  const value: unknown = values[index];
  return isFiniteNumber(value) ? value : null;
}

function stringAt(values: unknown, index: number): string | null {
  if (!Array.isArray(values)) return null;
  const value: unknown = values[index];
  return typeof value === "string" ? value : null;
}

async function fetchOpenMeteo<T>(url: URL): Promise<T> {
  let response: Response;
  try {
    response = await fetch(url, {
      headers: { Accept: "application/json" },
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
      cache: "no-store",
    });
  } catch (error) {
    console.error("[clima-pulse] No se pudo conectar con Open-Meteo:", error);
    throw new OpenMeteoError(
      "No pudimos conectar con Open-Meteo. Inténtalo de nuevo en unos segundos.",
      504,
    );
  }

  let body: unknown;
  try {
    body = await response.json();
  } catch (error) {
    console.error("[clima-pulse] Respuesta no JSON de Open-Meteo:", error);
    throw new OpenMeteoError(
      "Open-Meteo devolvió una respuesta inesperada. Inténtalo de nuevo.",
      502,
    );
  }

  if (!response.ok) {
    const reason =
      isRecord(body) && typeof body.reason === "string" ? body.reason : null;
    console.error(
      `[clima-pulse] Open-Meteo respondió ${response.status}${reason ? `: ${reason}` : ""}`,
    );
    if (response.status === 429) {
      throw new OpenMeteoError(
        "El servicio meteorológico está recibiendo muchas solicitudes. Espera unos segundos y vuelve a intentarlo.",
        503,
      );
    }
    throw new OpenMeteoError(
      "El servicio meteorológico no está disponible en este momento. Inténtalo de nuevo en unos minutos.",
      502,
    );
  }

  return body as T;
}

export async function searchCities(query: string): Promise<City[]> {
  const url = new URL(GEOCODING_URL);
  url.searchParams.set("name", query);
  url.searchParams.set("count", String(GEOCODING_RESULTS));
  url.searchParams.set("language", "es");
  url.searchParams.set("format", "json");

  const data = await fetchOpenMeteo<RawGeocodeResponse>(url);
  if (!Array.isArray(data.results)) return [];

  const cities: City[] = [];
  for (const place of data.results) {
    if (
      !isRecord(place) ||
      !isFiniteNumber(place.id) ||
      typeof place.name !== "string" ||
      !isFiniteNumber(place.latitude) ||
      !isFiniteNumber(place.longitude)
    ) {
      continue;
    }
    const city: City = {
      id: place.id,
      name: place.name,
      latitude: place.latitude,
      longitude: place.longitude,
      country: stringOr(place.country, "—"),
      countryCode: stringOr(place.country_code, ""),
    };
    if (typeof place.admin1 === "string" && place.admin1.length > 0) {
      city.admin1 = place.admin1;
    }
    if (typeof place.timezone === "string" && place.timezone.length > 0) {
      city.timezone = place.timezone;
    }
    cities.push(city);
  }
  return cities;
}

export async function getForecast(
  latitude: number,
  longitude: number,
): Promise<WeatherData> {
  const url = new URL(FORECAST_URL);
  url.searchParams.set("latitude", String(latitude));
  url.searchParams.set("longitude", String(longitude));
  url.searchParams.set("current", CURRENT_FIELDS.join(","));
  url.searchParams.set("hourly", HOURLY_FIELDS.join(","));
  url.searchParams.set("daily", DAILY_FIELDS.join(","));
  url.searchParams.set("timezone", "auto");
  url.searchParams.set("forecast_days", String(FORECAST_DAYS));

  const raw = await fetchOpenMeteo<RawForecastResponse>(url);
  return normalizeForecast(raw);
}

function normalizeForecast(raw: RawForecastResponse): WeatherData {
  const currentBlock = raw.current;
  const currentTime = currentBlock?.time;
  if (
    !isRecord(currentBlock) ||
    typeof currentTime !== "string" ||
    !isFiniteNumber(currentBlock.temperature_2m) ||
    !isFiniteNumber(currentBlock.weather_code)
  ) {
    throw new OpenMeteoError(
      "Open-Meteo devolvió datos incompletos. Inténtalo de nuevo en unos segundos.",
      502,
    );
  }

  const current: CurrentWeather = {
    time: currentTime,
    temperature: currentBlock.temperature_2m,
    apparentTemperature: numberOr(
      currentBlock.apparent_temperature,
      currentBlock.temperature_2m,
    ),
    relativeHumidity: numberOr(currentBlock.relative_humidity_2m),
    precipitation: numberOr(currentBlock.precipitation),
    weatherCode: currentBlock.weather_code,
    isDay: currentBlock.is_day !== 0,
    cloudCover: numberOr(currentBlock.cloud_cover),
    surfacePressure: numberOr(currentBlock.surface_pressure),
    windSpeed: numberOr(currentBlock.wind_speed_10m),
    windDirection: numberOr(currentBlock.wind_direction_10m),
    windGusts: numberOr(currentBlock.wind_gusts_10m),
  };

  const hourlyBlock = raw.hourly;
  const hourlyTimes = Array.isArray(hourlyBlock?.time) ? hourlyBlock.time : [];
  const currentHourPrefix = currentTime.slice(0, 13);
  const hourly: HourlyForecast[] = [];
  for (let index = 0; index < hourlyTimes.length; index += 1) {
    if (hourly.length >= HOURLY_POINTS) break;
    const time = stringAt(hourlyTimes, index);
    const temperature = numberAt(hourlyBlock?.temperature_2m, index);
    const weatherCode = numberAt(hourlyBlock?.weather_code, index);
    if (
      time === null ||
      time.slice(0, 13) < currentHourPrefix ||
      temperature === null ||
      weatherCode === null
    ) {
      continue;
    }
    hourly.push({
      time,
      temperature,
      precipitationProbability: numberOr(
        numberAt(hourlyBlock?.precipitation_probability, index),
      ),
      weatherCode,
      isDay: numberAt(hourlyBlock?.is_day, index) !== 0,
    });
  }

  const dailyBlock = raw.daily;
  const dailyDates = Array.isArray(dailyBlock?.time) ? dailyBlock.time : [];
  const daily: DailyForecast[] = [];
  for (let index = 0; index < dailyDates.length; index += 1) {
    const date = stringAt(dailyDates, index);
    const weatherCode = numberAt(dailyBlock?.weather_code, index);
    const temperatureMax = numberAt(dailyBlock?.temperature_2m_max, index);
    const temperatureMin = numberAt(dailyBlock?.temperature_2m_min, index);
    if (
      date === null ||
      weatherCode === null ||
      temperatureMax === null ||
      temperatureMin === null
    ) {
      continue;
    }
    daily.push({
      date,
      weatherCode,
      temperatureMax,
      temperatureMin,
      apparentTemperatureMax: numberOr(
        numberAt(dailyBlock?.apparent_temperature_max, index),
        temperatureMax,
      ),
      apparentTemperatureMin: numberOr(
        numberAt(dailyBlock?.apparent_temperature_min, index),
        temperatureMin,
      ),
      sunrise:
        stringAt(dailyBlock?.sunrise, index) ?? `${date.slice(0, 10)}T00:00`,
      sunset:
        stringAt(dailyBlock?.sunset, index) ?? `${date.slice(0, 10)}T00:00`,
      precipitationProbabilityMax: numberOr(
        numberAt(dailyBlock?.precipitation_probability_max, index),
      ),
      uvIndexMax: numberOr(numberAt(dailyBlock?.uv_index_max, index)),
      windSpeedMax: numberOr(numberAt(dailyBlock?.wind_speed_10m_max, index)),
    });
  }

  if (daily.length === 0) {
    throw new OpenMeteoError(
      "Open-Meteo no devolvió un pronóstico diario válido. Inténtalo de nuevo.",
      502,
    );
  }

  return {
    latitude: numberOr(raw.latitude),
    longitude: numberOr(raw.longitude),
    timezone: stringOr(raw.timezone, "GMT"),
    timezoneAbbreviation: stringOr(raw.timezone_abbreviation, "GMT"),
    utcOffsetSeconds: numberOr(raw.utc_offset_seconds),
    elevation: numberOr(raw.elevation),
    current,
    hourly,
    daily,
  };
}

export function openMeteoErrorResponse(error: unknown): Response {
  if (error instanceof OpenMeteoError) {
    return Response.json({ error: error.message }, { status: error.status });
  }
  console.error("[clima-pulse] Error inesperado en la API:", error);
  return Response.json(
    { error: "Ocurrió un error inesperado. Inténtalo de nuevo en unos segundos." },
    { status: 500 },
  );
}
