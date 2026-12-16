import type {
  City,
  CurrentWeather,
  DailyForecast,
  HourlyForecast,
  WeatherData,
} from "@/types/weather";

export function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function isFiniteNumber(value: unknown): value is number {
  return typeof value === "number" && Number.isFinite(value);
}

function isString(value: unknown): value is string {
  return typeof value === "string";
}

function isBoolean(value: unknown): value is boolean {
  return typeof value === "boolean";
}

export function isCity(value: unknown): value is City {
  if (!isRecord(value)) return false;
  if (
    !isFiniteNumber(value.id) ||
    !isString(value.name) ||
    !isString(value.country) ||
    !isString(value.countryCode)
  ) {
    return false;
  }
  if (
    !isFiniteNumber(value.latitude) ||
    value.latitude < -90 ||
    value.latitude > 90 ||
    !isFiniteNumber(value.longitude) ||
    value.longitude < -180 ||
    value.longitude > 180
  ) {
    return false;
  }
  if (value.admin1 !== undefined && !isString(value.admin1)) return false;
  if (value.timezone !== undefined && !isString(value.timezone)) return false;
  return true;
}

function isCurrentWeather(value: unknown): value is CurrentWeather {
  if (!isRecord(value)) return false;
  return (
    isString(value.time) &&
    isFiniteNumber(value.temperature) &&
    isFiniteNumber(value.apparentTemperature) &&
    isFiniteNumber(value.relativeHumidity) &&
    isFiniteNumber(value.precipitation) &&
    isFiniteNumber(value.weatherCode) &&
    isBoolean(value.isDay) &&
    isFiniteNumber(value.cloudCover) &&
    isFiniteNumber(value.surfacePressure) &&
    isFiniteNumber(value.windSpeed) &&
    isFiniteNumber(value.windDirection) &&
    isFiniteNumber(value.windGusts)
  );
}

function isHourlyForecast(value: unknown): value is HourlyForecast {
  if (!isRecord(value)) return false;
  return (
    isString(value.time) &&
    isFiniteNumber(value.temperature) &&
    isFiniteNumber(value.precipitationProbability) &&
    isFiniteNumber(value.weatherCode) &&
    isBoolean(value.isDay)
  );
}

function isDailyForecast(value: unknown): value is DailyForecast {
  if (!isRecord(value)) return false;
  return (
    isString(value.date) &&
    isFiniteNumber(value.weatherCode) &&
    isFiniteNumber(value.temperatureMax) &&
    isFiniteNumber(value.temperatureMin) &&
    isFiniteNumber(value.apparentTemperatureMax) &&
    isFiniteNumber(value.apparentTemperatureMin) &&
    isString(value.sunrise) &&
    isString(value.sunset) &&
    isFiniteNumber(value.precipitationProbabilityMax) &&
    isFiniteNumber(value.uvIndexMax) &&
    isFiniteNumber(value.windSpeedMax)
  );
}

export function isWeatherData(value: unknown): value is WeatherData {
  if (!isRecord(value)) return false;
  if (
    !isFiniteNumber(value.latitude) ||
    !isFiniteNumber(value.longitude) ||
    !isString(value.timezone) ||
    !isString(value.timezoneAbbreviation) ||
    !isFiniteNumber(value.utcOffsetSeconds) ||
    !isFiniteNumber(value.elevation) ||
    !isCurrentWeather(value.current)
  ) {
    return false;
  }
  if (!Array.isArray(value.hourly) || !value.hourly.every(isHourlyForecast)) {
    return false;
  }
  if (
    !Array.isArray(value.daily) ||
    value.daily.length === 0 ||
    !value.daily.every(isDailyForecast)
  ) {
    return false;
  }
  return true;
}

export function getApiError(payload: unknown): string | null {
  if (!isRecord(payload) || typeof payload.error !== "string") return null;
  const message = payload.error.trim();
  return message.length > 0 ? message : null;
}
