import {
  openMeteoErrorResponse,
  searchCities,
} from "@/lib/open-meteo";

const MIN_QUERY_LENGTH = 2;
const MAX_QUERY_LENGTH = 80;
const CACHE_CONTROL =
  "public, s-maxage=86400, stale-while-revalidate=604800";

function getQueryError(query: string): string | null {
  if (query.length < MIN_QUERY_LENGTH) {
    return "Escribe al menos 2 letras para buscar una ciudad.";
  }
  if (query.length > MAX_QUERY_LENGTH) {
    return "La búsqueda es demasiado larga. Prueba con menos caracteres.";
  }
  return null;
}

export async function GET(request: Request): Promise<Response> {
  const { searchParams } = new URL(request.url);
  const query = (searchParams.get("q") ?? "").trim();
  const queryError = getQueryError(query);

  if (queryError) {
    return Response.json({ error: queryError }, { status: 400 });
  }

  try {
    const results = await searchCities(query);
    return Response.json(
      { results },
      { headers: { "Cache-Control": CACHE_CONTROL } },
    );
  } catch (error) {
    return openMeteoErrorResponse(error);
  }
}
