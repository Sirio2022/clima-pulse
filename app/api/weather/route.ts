import { getForecast, openMeteoErrorResponse } from "@/lib/open-meteo";

const MIN_LATITUDE = -90;
const MAX_LATITUDE = 90;
const MIN_LONGITUDE = -180;
const MAX_LONGITUDE = 180;
const CACHE_CONTROL =
  "public, s-maxage=300, stale-while-revalidate=600";

function parseCoordinate(
  rawValue: string | null,
  min: number,
  max: number,
): number | null {
  if (rawValue === null || rawValue.trim() === "") return null;
  const value = Number(rawValue);
  if (!Number.isFinite(value) || value < min || value > max) return null;
  return value;
}

export async function GET(request: Request): Promise<Response> {
  const { searchParams } = new URL(request.url);
  const latitude = parseCoordinate(
    searchParams.get("lat"),
    MIN_LATITUDE,
    MAX_LATITUDE,
  );
  const longitude = parseCoordinate(
    searchParams.get("lon"),
    MIN_LONGITUDE,
    MAX_LONGITUDE,
  );

  if (latitude === null || longitude === null) {
    return Response.json(
      {
        error:
          "Las coordenadas no son válidas. Deben incluir latitud y longitud.",
      },
      { status: 400 },
    );
  }

  try {
    const weather = await getForecast(latitude, longitude);
    return Response.json(weather, {
      headers: { "Cache-Control": CACHE_CONTROL },
    });
  } catch (error) {
    return openMeteoErrorResponse(error);
  }
}
