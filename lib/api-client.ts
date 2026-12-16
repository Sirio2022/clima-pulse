import { getApiError, isCity, isRecord, isWeatherData } from "@/lib/guards";
import type { City, WeatherData } from "@/types/weather";

export class ApiClientError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ApiClientError";
  }
}

async function readJson(response: Response): Promise<unknown> {
  try {
    return await response.json();
  } catch {
    return null;
  }
}

export async function fetchCities(
  query: string,
  signal?: AbortSignal,
): Promise<City[]> {
  let response: Response;
  try {
    response = await fetch(`/api/geocode?q=${encodeURIComponent(query)}`, {
      signal,
      headers: { Accept: "application/json" },
    });
  } catch (error) {
    if (signal?.aborted) throw error;
    throw new ApiClientError(
      "No pudimos conectar con el buscador. Revisa tu conexión e inténtalo de nuevo.",
    );
  }

  const payload = await readJson(response);
  if (!response.ok) {
    throw new ApiClientError(
      getApiError(payload) ?? "No pudimos buscar ciudades. Inténtalo de nuevo.",
    );
  }
  if (!isRecord(payload) || !Array.isArray(payload.results)) {
    throw new ApiClientError(
      "Recibimos una respuesta inesperada del buscador. Inténtalo de nuevo.",
    );
  }
  return payload.results.filter(isCity);
}

export async function fetchWeather(
  latitude: number,
  longitude: number,
  signal?: AbortSignal,
): Promise<WeatherData> {
  const params = new URLSearchParams({
    lat: latitude.toFixed(4),
    lon: longitude.toFixed(4),
  });

  let response: Response;
  try {
    response = await fetch(`/api/weather?${params.toString()}`, {
      signal,
      headers: { Accept: "application/json" },
    });
  } catch (error) {
    if (signal?.aborted) throw error;
    throw new ApiClientError(
      "No pudimos conectar con el servidor. Revisa tu conexión e inténtalo de nuevo.",
    );
  }

  const payload = await readJson(response);
  if (!response.ok) {
    throw new ApiClientError(
      getApiError(payload) ?? "No pudimos obtener el pronóstico. Inténtalo de nuevo.",
    );
  }
  if (!isWeatherData(payload)) {
    throw new ApiClientError(
      "Recibimos una respuesta inesperada del servidor. Inténtalo de nuevo.",
    );
  }
  return payload;
}
