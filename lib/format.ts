const longDateFormatter = new Intl.DateTimeFormat("es-ES", {
  weekday: "long",
  day: "numeric",
  month: "long",
});

const shortDateFormatter = new Intl.DateTimeFormat("es-ES", {
  day: "numeric",
  month: "short",
});

const weekdayFormatter = new Intl.DateTimeFormat("es-ES", {
  weekday: "long",
});

const WIND_DIRECTIONS = [
  "N",
  "NNE",
  "NE",
  "ENE",
  "E",
  "ESE",
  "SE",
  "SSE",
  "S",
  "SSO",
  "SO",
  "OSO",
  "O",
  "ONO",
  "NO",
  "NNO",
] as const;

function parseLocalDate(value: string): Date | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(value);
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const date = new Date(year, month - 1, day);
  return Number.isNaN(date.getTime()) ? null : date;
}

export function capitalize(text: string): string {
  if (text.length === 0) return text;
  return text.charAt(0).toUpperCase() + text.slice(1);
}

export function roundTemperature(value: number): number {
  const rounded = Math.round(value);
  return Object.is(rounded, -0) ? 0 : rounded;
}

export function formatTemperature(value: number): string {
  return `${roundTemperature(value)}°`;
}

export function formatLongDate(value: string): string {
  const date = parseLocalDate(value);
  if (!date) return value;
  return capitalize(longDateFormatter.format(date));
}

export function formatShortDate(value: string): string {
  const date = parseLocalDate(value);
  if (!date) return value;
  return shortDateFormatter.format(date).replace(".", "");
}

export function formatDayLabel(dateString: string, index: number): string {
  if (index === 0) return "Hoy";
  if (index === 1) return "Mañana";
  const date = parseLocalDate(dateString);
  if (!date) return dateString;
  return capitalize(weekdayFormatter.format(date));
}

/** Devuelve HH:MM de una fecha ISO local de Open-Meteo (sin zona horaria). */
export function formatClockTime(isoDateTime: string): string {
  const match = /T(\d{2}:\d{2})/.exec(isoDateTime);
  return match ? match[1] : isoDateTime;
}

export function getWindDirectionLabel(degrees: number): string {
  const normalized = ((degrees % 360) + 360) % 360;
  const index = Math.round(normalized / 22.5) % WIND_DIRECTIONS.length;
  return WIND_DIRECTIONS[index] ?? "N";
}

export function formatUvIndex(value: number): string {
  const rounded = Math.max(0, Math.round(value));
  const level =
    value < 3
      ? "Bajo"
      : value < 6
        ? "Moderado"
        : value < 8
          ? "Alto"
          : value < 11
            ? "Muy alto"
            : "Extremo";
  return `${rounded} · ${level}`;
}

export function countryFlag(countryCode: string): string {
  const code = countryCode.trim().toUpperCase();
  if (!/^[A-Z]{2}$/.test(code)) return "🌍";
  return String.fromCodePoint(
    ...Array.from(code, (char) => 0x1f1e6 + char.charCodeAt(0) - 65),
  );
}
