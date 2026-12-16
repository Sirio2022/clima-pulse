export type WeatherIconName =
  | "clear"
  | "partly-cloudy"
  | "cloudy"
  | "fog"
  | "drizzle"
  | "rain"
  | "snow"
  | "thunder";

export type WeatherThemeId =
  | "clear-day"
  | "clear-night"
  | "cloudy-day"
  | "cloudy-night"
  | "rain"
  | "snow"
  | "thunder"
  | "fog";

export interface WeatherTheme {
  readonly id: WeatherThemeId;
  readonly from: string;
  readonly via: string;
  readonly to: string;
  readonly glow: string;
  readonly shadow: string;
  readonly orbPrimary: string;
  readonly orbSecondary: string;
}

export interface WeatherCondition {
  readonly label: string;
  readonly icon: WeatherIconName;
  readonly theme: WeatherThemeId;
}

const WEATHER_THEMES: Record<WeatherThemeId, WeatherTheme> = {
  "clear-day": {
    id: "clear-day",
    from: "#144fb5",
    via: "#2c86e3",
    to: "#58b5ee",
    glow: "rgba(255, 216, 110, 0.55)",
    shadow: "rgba(20, 79, 181, 0.55)",
    orbPrimary: "#8fcbff",
    orbSecondary: "#ffd98a",
  },
  "clear-night": {
    id: "clear-night",
    from: "#080e29",
    via: "#19285b",
    to: "#33457e",
    glow: "rgba(170, 186, 255, 0.36)",
    shadow: "rgba(8, 14, 41, 0.55)",
    orbPrimary: "#8797ff",
    orbSecondary: "#f6d58b",
  },
  "cloudy-day": {
    id: "cloudy-day",
    from: "#27435f",
    via: "#466b8b",
    to: "#7292ae",
    glow: "rgba(255, 255, 255, 0.25)",
    shadow: "rgba(39, 67, 95, 0.5)",
    orbPrimary: "#a8c6dd",
    orbSecondary: "#f2c58c",
  },
  "cloudy-night": {
    id: "cloudy-night",
    from: "#0a1220",
    via: "#1b2a44",
    to: "#364963",
    glow: "rgba(154, 177, 219, 0.28)",
    shadow: "rgba(10, 18, 32, 0.55)",
    orbPrimary: "#6f86b3",
    orbSecondary: "#e3bb7a",
  },
  rain: {
    id: "rain",
    from: "#112742",
    via: "#254a70",
    to: "#3f6c94",
    glow: "rgba(123, 211, 255, 0.28)",
    shadow: "rgba(17, 39, 66, 0.55)",
    orbPrimary: "#6cb6e8",
    orbSecondary: "#9fd8c9",
  },
  snow: {
    id: "snow",
    from: "#2f5477",
    via: "#577fa4",
    to: "#7da2c2",
    glow: "rgba(255, 255, 255, 0.38)",
    shadow: "rgba(47, 84, 119, 0.5)",
    orbPrimary: "#bfe1fa",
    orbSecondary: "#ffffff",
  },
  thunder: {
    id: "thunder",
    from: "#130f2a",
    via: "#2f245b",
    to: "#55438f",
    glow: "rgba(255, 209, 102, 0.34)",
    shadow: "rgba(19, 15, 42, 0.6)",
    orbPrimary: "#8b7bf0",
    orbSecondary: "#ffd166",
  },
  fog: {
    id: "fog",
    from: "#37434f",
    via: "#606d7b",
    to: "#84919e",
    glow: "rgba(255, 255, 255, 0.24)",
    shadow: "rgba(55, 67, 79, 0.5)",
    orbPrimary: "#b5c0ca",
    orbSecondary: "#d8c7a8",
  },
};

export function getWeatherTheme(theme: WeatherThemeId): WeatherTheme {
  return WEATHER_THEMES[theme];
}

/**
 * Traduce los códigos WMO que devuelve Open-Meteo a texto en español,
 * un icono propio y una paleta visual para la tarjeta principal.
 */
export function getWeatherInfo(code: number, isDay: boolean): WeatherCondition {
  switch (code) {
    case 0:
      return {
        label: "Despejado",
        icon: "clear",
        theme: isDay ? "clear-day" : "clear-night",
      };
    case 1:
      return {
        label: "Mayormente despejado",
        icon: "partly-cloudy",
        theme: isDay ? "clear-day" : "cloudy-night",
      };
    case 2:
      return {
        label: "Parcialmente nublado",
        icon: "partly-cloudy",
        theme: isDay ? "clear-day" : "cloudy-night",
      };
    case 3:
      return {
        label: "Nublado",
        icon: "cloudy",
        theme: isDay ? "cloudy-day" : "cloudy-night",
      };
    case 45:
      return { label: "Niebla", icon: "fog", theme: "fog" };
    case 48:
      return { label: "Niebla con escarcha", icon: "fog", theme: "fog" };
    case 51:
      return { label: "Llovizna ligera", icon: "drizzle", theme: "rain" };
    case 53:
      return { label: "Llovizna moderada", icon: "drizzle", theme: "rain" };
    case 55:
      return { label: "Llovizna intensa", icon: "drizzle", theme: "rain" };
    case 56:
    case 57:
      return { label: "Llovizna helada", icon: "drizzle", theme: "rain" };
    case 61:
      return { label: "Lluvia ligera", icon: "rain", theme: "rain" };
    case 63:
      return { label: "Lluvia moderada", icon: "rain", theme: "rain" };
    case 65:
      return { label: "Lluvia intensa", icon: "rain", theme: "rain" };
    case 66:
    case 67:
      return { label: "Lluvia helada", icon: "rain", theme: "rain" };
    case 71:
      return { label: "Nieve ligera", icon: "snow", theme: "snow" };
    case 73:
      return { label: "Nieve moderada", icon: "snow", theme: "snow" };
    case 75:
      return { label: "Nieve intensa", icon: "snow", theme: "snow" };
    case 77:
      return { label: "Granos de nieve", icon: "snow", theme: "snow" };
    case 80:
      return { label: "Chubascos ligeros", icon: "rain", theme: "rain" };
    case 81:
      return { label: "Chubascos moderados", icon: "rain", theme: "rain" };
    case 82:
      return { label: "Chubascos intensos", icon: "rain", theme: "rain" };
    case 85:
      return {
        label: "Chubascos de nieve ligeros",
        icon: "snow",
        theme: "snow",
      };
    case 86:
      return {
        label: "Chubascos de nieve intensos",
        icon: "snow",
        theme: "snow",
      };
    case 95:
      return { label: "Tormenta eléctrica", icon: "thunder", theme: "thunder" };
    case 96:
    case 99:
      return {
        label: "Tormenta con granizo",
        icon: "thunder",
        theme: "thunder",
      };
    default:
      return {
        label: "Condición variable",
        icon: isDay ? "partly-cloudy" : "cloudy",
        theme: isDay ? "cloudy-day" : "cloudy-night",
      };
  }
}
