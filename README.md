# Clima Pulse

Aplicación del clima moderna, responsive y lista para desplegar en Vercel. Consulta el clima actual, el pronóstico por horas y de 7 días de cualquier ciudad del mundo usando la API gratuita de [Open-Meteo](https://open-meteo.com/), sin registro ni API keys.

![Clima Pulse — vista principal con el clima actual de Madrid, el buscador y las ciudades favoritas](docs/preview.png)

## Características

- **Buscador con autocompletado**: debounce, navegación con teclado (`↑`, `↓`, `Enter`, `Esc`), atajo `/` o `⌘/Ctrl + K` y sugerencias de ciudades populares.
- **Tarjeta de clima dinámica**: temperatura, sensación térmica, condición, presión, humedad, viento, rachas y probabilidad de lluvia. La paleta, el fondo y la animación del icono cambian según el clima y si es de día o de noche.
- **Pronóstico**: próximas 24 horas con carrusel horizontal y pronóstico de 7 días seleccionable con detalles (sensación, amanecer, atardecer, índice UV, viento y lluvia).
- **Favoritos en `localStorage`**: guarda, quita y abre ciudades guardadas. Se sincronizan entre pestañas del mismo navegador.
- **Estados completos**: carga con skeletons, errores con reintento, aviso si falla una actualización y respeto por `prefers-reduced-motion`.
- **Modo claro y oscuro**: sigue la preferencia del sistema, se cambia con un botón en la cabecera y recuerda la elección en `localStorage`.
- **Diseño responsive**: pensado para móvil, tablet y escritorio, con Tailwind CSS v4.
- **TypeScript estricto** y alias `@/*` para todos los imports internos.

## Stack

- [Next.js 16](https://nextjs.org/) (App Router, Route Handlers, Cache Components)
- [React 19](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/) en modo estricto
- [Tailwind CSS v4](https://tailwindcss.com/) con `@tailwindcss/turbopack`
- [Open-Meteo](https://open-meteo.com/) — Geocoding API + Forecast API

## Empezar en local

```bash
pnpm install
pnpm dev
```

Abre [http://localhost:3000](http://localhost:3000). No hace falta configurar variables de entorno ni claves.

### Scripts

| Comando | Descripción |
| --- | --- |
| `pnpm dev` | Servidor de desarrollo |
| `pnpm build` | Build de producción |
| `pnpm start` | Servidor de producción |
| `pnpm lint` | ESLint |

## API interna

La app nunca llama a Open-Meteo desde el navegador: lo hace a través de dos Route Handlers que normalizan y validan la respuesta.

### `GET /api/geocode?q={ciudad}`

Busca ciudades por nombre (mínimo 2 caracteres) y devuelve hasta 8 resultados normalizados.

```bash
curl "http://localhost:3000/api/geocode?q=Valencia"
```

```json
{
  "results": [
    {
      "id": 2509954,
      "name": "Valencia",
      "latitude": 39.47391,
      "longitude": -0.37966,
      "country": "España",
      "countryCode": "ES",
      "admin1": "Comunidad Valenciana",
      "timezone": "Europe/Madrid"
    }
  ]
}
```

### `GET /api/weather?lat={latitud}&lon={longitud}`

Obtiene el clima actual, las próximas 24 horas y el pronóstico diario de 7 días. Incluye `timezone=auto` para que las horas y los días se muestren en la zona horaria de la ciudad.

```bash
curl "http://localhost:3000/api/weather?lat=40.4165&lon=-3.7026"
```

Errores: ambos endpoints devuelven `{ "error": "..." }` con un código HTTP adecuado (`400` para parámetros inválidos, `502`/`503`/`504` para fallos de Open-Meteo).

## Estructura

```text
app/
├── api/
│   ├── geocode/route.ts      # Proxy + normalización del geocoding
│   └── weather/route.ts      # Proxy + normalización del pronóstico
├── globals.css               # Tailwind, tema visual y animaciones
├── icon.svg                  # Favicon de Clima Pulse
├── layout.tsx                # Fuentes, metadatos y layout raíz
└── page.tsx                  # Composición de la pantalla principal
components/
├── CitySearch.tsx            # Buscador con autocompletado y teclado
├── FavoriteCities.tsx        # Panel de favoritos
├── ForecastList.tsx          # Próximas 24 h + 7 días
├── WeatherCard.tsx           # Tarjeta principal de clima
└── WeatherIcon.tsx           # Iconos climáticos animados de la tarjeta principal
lib/
├── api-client.ts             # Cliente tipado de las rutas internas
├── cities.ts                 # Ciudad por defecto y sugerencias
├── favorites.ts              # Store de favoritos con useSyncExternalStore
├── format.ts                 # Formateo de fechas, viento, UV, banderas...
├── guards.ts                 # Validaciones en tiempo de ejecución
├── open-meteo.ts             # Cliente de Open-Meteo (solo servidor)
├── weather-codes.ts          # Códigos WMO → español, iconos y temas
└── weather-icons.ts          # Mapeo de condiciones a iconos de lucide-react
types/
└── weather.ts                # Tipos compartidos
```

## Favoritos

Se guardan en `localStorage` bajo la clave `clima-pulse:favorites:v1`. El estado se lee con `useSyncExternalStore` para evitar desajustes de hidratación, se valida al cargarlo y se sincroniza entre pestañas mediante el evento `storage`.

## Desplegar en Vercel

1. Sube el repositorio a GitHub, GitLab o Bitbucket.
2. En [Vercel](https://vercel.com/new), importa el proyecto. Vercel detecta Next.js automáticamente.
3. No agregues variables de entorno: la app funciona sin API keys.
4. Despliega. Las rutas `/api/geocode` y `/api/weather` se ejecutan como funciones de Vercel y las respuestas incluyen cabeceras `Cache-Control` para aliviar la carga sobre Open-Meteo.

## Créditos

Datos meteorológicos y geocodificación proporcionados por [Open-Meteo](https://open-meteo.com/). Su plan gratuito está pensado para uso no comercial; revisa sus [términos](https://open-meteo.com/en/terms) antes de usarlo comercialmente.
