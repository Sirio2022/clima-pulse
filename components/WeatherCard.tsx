"use client";

import type { CSSProperties, ReactNode } from "react";
import { getCityRegion } from "@/lib/cities";
import {
  formatClockTime,
  formatLongDate,
  formatTemperature,
  getWindDirectionLabel,
  roundTemperature,
} from "@/lib/format";
import {
  getWeatherInfo,
  getWeatherTheme,
  type WeatherTheme,
} from "@/lib/weather-codes";
import type { City, WeatherData } from "@/types/weather";
import { WeatherIcon } from "@/components/WeatherIcon";
import {
  AlertIcon,
  CloudRainIcon,
  DropletIcon,
  GaugeIcon,
  HeartIcon,
  MapPinIcon,
  RefreshIcon,
  WindIcon,
} from "@/components/icons";

interface WeatherCardProps {
  readonly city: City;
  readonly weather: WeatherData | null;
  readonly errorMessage: string | null;
  readonly isFavorite: boolean;
  readonly isRefreshing: boolean;
  readonly refreshNotice: string | null;
  readonly onToggleFavorite: () => void;
  readonly onRefresh: () => void;
  readonly onRetry: () => void;
}

interface WeatherThemeStyle extends CSSProperties {
  readonly "--wx-from": string;
  readonly "--wx-via": string;
  readonly "--wx-to": string;
  readonly "--wx-glow": string;
  readonly "--wx-shadow": string;
}

const WEATHER_SKELETON_TILES = ["tile-1", "tile-2", "tile-3", "tile-4"] as const;

function buildThemeStyle(theme: WeatherTheme): WeatherThemeStyle {
  return {
    "--wx-from": theme.from,
    "--wx-via": theme.via,
    "--wx-to": theme.to,
    "--wx-glow": theme.glow,
    "--wx-shadow": theme.shadow,
  };
}

function WeatherBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div className="absolute -right-24 -top-28 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.15)_0%,rgba(255,255,255,0)_70%)]" />
      <div className="absolute -bottom-36 -left-20 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(0,0,0,0.25)_0%,rgba(0,0,0,0)_70%)]" />
      <div className="absolute -right-12 top-10 h-64 w-64 rounded-full border border-white/10 sm:h-72 sm:w-72" />
      <div className="absolute right-10 top-32 h-44 w-44 rounded-full border border-white/7 sm:h-52 sm:w-52" />
      <div className="absolute inset-0 bg-linear-to-b from-[#07101e]/15 via-transparent to-[#07101e]/25" />
      <div className="weather-texture absolute inset-0" />
    </div>
  );
}

function MetricTile({
  icon,
  label,
  value,
  detail,
}: {
  readonly icon: ReactNode;
  readonly label: string;
  readonly value: string;
  readonly detail: string;
}) {
  return (
    <div className="rounded-2xl border border-white/15 bg-slate-950/20 px-3 py-3.5 backdrop-blur-md sm:px-4">
      <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-white/65 sm:text-[11px] sm:tracking-[0.16em]">
        {icon}
        <span>{label}</span>
      </div>
      <p className="mt-2 text-[21px] font-semibold leading-none tracking-[-0.02em] text-white sm:text-[22px]">
        {value}
      </p>
      <p
        className="mt-1.5 truncate text-[11px] font-medium text-white/60 sm:text-xs"
        title={detail}
      >
        {detail}
      </p>
    </div>
  );
}

function WeatherSkeleton({ city }: { readonly city: City }) {
  const style = buildThemeStyle(getWeatherTheme("clear-day"));

  return (
    <article
      aria-busy="true"
      aria-live="polite"
      className="weather-surface relative flex min-h-125 flex-col overflow-hidden rounded-[34px] p-6 text-white sm:p-8 lg:p-9"
      style={style}
    >
      <span className="sr-only">Cargando el clima de {city.name}…</span>
      <WeatherBackdrop />
      <div className="relative flex flex-1 flex-col">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0 flex-1 space-y-3">
            <div className="h-3 w-36 rounded-full bg-white/15" />
            <div className="h-10 w-52 max-w-[80%] animate-pulse rounded-2xl bg-white/15 motion-reduce:animate-none sm:h-12 sm:w-64" />
            <div className="h-3.5 w-44 rounded-full bg-white/10" />
          </div>
          <div className="flex gap-2">
            <div className="h-10 w-10 animate-pulse rounded-full bg-white/10 motion-reduce:animate-none sm:h-11 sm:w-24" />
            <div className="h-10 w-10 animate-pulse rounded-full bg-white/10 motion-reduce:animate-none sm:h-11 sm:w-11" />
          </div>
        </div>
        <div className="mt-8 flex flex-1 items-center justify-between gap-4">
          <div className="space-y-4">
            <div className="h-24 w-40 animate-pulse rounded-3xl bg-white/15 motion-reduce:animate-none sm:h-32 sm:w-56" />
            <div className="h-4 w-36 rounded-full bg-white/15" />
            <div className="h-3 w-48 max-w-full rounded-full bg-white/10" />
          </div>
          <div className="h-28 w-28 shrink-0 animate-pulse rounded-full bg-white/10 motion-reduce:animate-none sm:h-44 sm:w-44" />
        </div>
        <div className="mt-7 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          {WEATHER_SKELETON_TILES.map((item) => (
            <div
              key={item}
              className="h-22 animate-pulse rounded-2xl border border-white/10 bg-white/8 motion-reduce:animate-none"
            />
          ))}
        </div>
      </div>
    </article>
  );
}

function WeatherError({
  city,
  message,
  onRetry,
}: {
  readonly city: City;
  readonly message: string;
  readonly onRetry: () => void;
}) {
  const style = buildThemeStyle(getWeatherTheme("cloudy-day"));

  return (
    <article
      role="alert"
      className="weather-surface relative flex min-h-125 flex-col overflow-hidden rounded-[34px] p-6 text-white sm:p-8 lg:p-9"
      style={style}
    >
      <WeatherBackdrop />
      <div className="relative flex flex-1 flex-col">
        <div className="min-w-0">
          <p className="hero-text-shadow flex items-start gap-1.5 text-[10px] font-semibold uppercase leading-relaxed tracking-[0.18em] text-white/75 sm:items-center sm:text-[11px]">
            <MapPinIcon className="mt-px h-3.5 w-3.5 shrink-0 sm:mt-0" />
            <span>{getCityRegion(city)}</span>
          </p>
          <h2
            id="weather-city"
            className="hero-text-shadow mt-1.5 font-display text-[36px] leading-none tracking-[-0.01em] text-white sm:text-5xl"
          >
            {city.name}
          </h2>
        </div>
        <div className="flex flex-1 flex-col items-center justify-center py-8 text-center">
          <div className="flex h-20 w-20 items-center justify-center rounded-[26px] border border-white/15 bg-white/10 backdrop-blur-md">
            <WeatherIcon
              kind="cloudy"
              variant="onColor"
              animated={false}
              className="h-14 w-14"
            />
          </div>
          <h3 className="mt-5 font-display text-[30px] leading-tight text-white sm:text-4xl">
            El cielo no responde
          </h3>
          <p className="mt-2 max-w-sm text-sm leading-relaxed text-white/75">
            {message}
          </p>
          <button
            type="button"
            onClick={onRetry}
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-900 shadow-[0_16px_35px_-18px_rgba(0,0,0,0.5)] transition hover:bg-white/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 focus-visible:ring-offset-2 focus-visible:ring-offset-[#27435f] active:scale-95"
          >
            <RefreshIcon className="h-4 w-4" />
            Reintentar
          </button>
        </div>
      </div>
    </article>
  );
}

export function WeatherCard({
  city,
  weather,
  errorMessage,
  isFavorite,
  isRefreshing,
  refreshNotice,
  onToggleFavorite,
  onRefresh,
  onRetry,
}: WeatherCardProps) {
  if (!weather) {
    if (errorMessage) {
      return <WeatherError city={city} message={errorMessage} onRetry={onRetry} />;
    }
    return <WeatherSkeleton city={city} />;
  }

  const { current, daily } = weather;
  const today = daily[0];
  const condition = getWeatherInfo(current.weatherCode, current.isDay);
  const theme = getWeatherTheme(condition.theme);
  const region = getCityRegion(city);
  const temperature = roundTemperature(current.temperature);
  const rainChance = Math.round(today?.precipitationProbabilityMax ?? 0);

  return (
    <article
      aria-labelledby="weather-city"
      aria-busy={isRefreshing}
      className="weather-surface relative flex h-full min-h-125 flex-col overflow-hidden rounded-[34px] p-6 text-white sm:p-8 lg:p-9"
      style={buildThemeStyle(theme)}
    >
      <WeatherBackdrop />

      <div className="relative flex flex-1 flex-col">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="hero-text-shadow flex items-start gap-1.5 text-[10px] font-semibold uppercase leading-relaxed tracking-[0.18em] text-white/75 sm:items-center sm:text-[11px]">
              <MapPinIcon className="mt-px h-3.5 w-3.5 shrink-0 sm:mt-0" />
              <span className="line-clamp-2">{region}</span>
            </p>
            <h2
              id="weather-city"
              className="hero-text-shadow mt-1.5 text-balance font-display text-[36px] leading-[0.95] tracking-[-0.015em] text-white sm:text-5xl lg:text-[54px]"
            >
              {city.name}
            </h2>
            <p className="hero-text-shadow mt-2.5 flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-[13px] font-medium text-white/75 sm:text-sm">
              <span>{formatLongDate(current.time)}</span>
              <span aria-hidden="true" className="text-white/40">
                ·
              </span>
              <span className="whitespace-nowrap">
                {formatClockTime(current.time)} h
              </span>
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={onToggleFavorite}
              aria-pressed={isFavorite}
              aria-label={`Guardar ${city.name} en favoritos`}
              className={`group inline-flex h-10 items-center justify-center gap-2 rounded-full border px-3 text-sm font-semibold backdrop-blur-md transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/85 active:scale-95 sm:h-11 sm:px-4 ${
                isFavorite
                  ? "border-white bg-white text-slate-900 shadow-[0_12px_28px_-14px_rgba(0,0,0,0.45)]"
                  : "border-white/25 bg-white/10 text-white hover:border-white/45 hover:bg-white/20"
              }`}
            >
              <HeartIcon
                className={`h-4.5 w-4.5 transition-transform duration-300 group-hover:scale-110 ${
                  isFavorite ? "text-rose-500" : ""
                }`}
                fill={isFavorite ? "currentColor" : "none"}
              />
              <span className="hidden sm:inline">
                {isFavorite ? "Guardada" : "Guardar"}
              </span>
            </button>
            <button
              type="button"
              onClick={onRefresh}
              disabled={isRefreshing}
              aria-label="Actualizar datos del clima"
              title="Actualizar datos"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white backdrop-blur-md transition hover:border-white/45 hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/85 active:scale-95 disabled:cursor-wait disabled:opacity-60 sm:h-11 sm:w-11"
            >
              <RefreshIcon
                className={`h-4.5 w-4.5 ${
                  isRefreshing ? "animate-spin motion-reduce:animate-none" : ""
                }`}
              />
            </button>
          </div>
        </div>

        <div className="mt-6 flex flex-1 items-center justify-between gap-2 sm:mt-8">
          <div className="min-w-0">
            <p className="hero-text-shadow font-display text-[92px] leading-[0.8] tracking-[-0.035em] text-white sm:text-[128px] lg:text-[148px]">
              <span className="sr-only">
                Temperatura actual: {temperature} grados Celsius.
              </span>
              <span aria-hidden="true">
                {temperature}
                <span className="ml-0.5 inline-block align-top text-[0.46em] leading-none tracking-normal">
                  °
                </span>
              </span>
            </p>
            <div className="mt-5 sm:mt-6">
              <p className="hero-text-shadow text-lg font-semibold leading-tight text-white sm:text-xl">
                {condition.label}
              </p>
              <p className="hero-text-shadow mt-1.5 text-[13px] font-medium leading-relaxed text-white/80 sm:text-sm">
                Sensación de {formatTemperature(current.apparentTemperature)}
                {today
                  ? ` · Máx ${formatTemperature(today.temperatureMax)} / Mín ${formatTemperature(today.temperatureMin)}`
                  : ""}
              </p>
            </div>
          </div>

          <div className="relative flex shrink-0 items-center justify-center">
            <div
              aria-hidden="true"
              className="absolute h-40 w-40 rounded-full sm:h-56 sm:w-56"
              style={{
                background: `radial-gradient(circle, ${theme.glow} 0%, transparent 68%)`,
              }}
            />
            <div
              aria-hidden="true"
              className="absolute bottom-0 h-16 w-36 rounded-full sm:h-20 sm:w-56"
              style={{
                background:
                  "radial-gradient(ellipse at center, rgba(6, 18, 38, 0.28) 0%, transparent 70%)",
              }}
            />
            <WeatherIcon
              kind={condition.icon}
              isDay={current.isDay}
              variant="onColor"
              className="wx-float relative h-32 w-32 sm:h-48 sm:w-48 lg:h-56 lg:w-56"
            />
          </div>
        </div>

        {refreshNotice ? (
          <output className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-amber-200/25 bg-amber-300/15 px-3.5 py-2.5 text-xs font-medium text-amber-50 backdrop-blur-md">
            <span className="flex min-w-0 items-start gap-2">
              <AlertIcon className="mt-px h-4 w-4 shrink-0 text-amber-200" />
              <span>{refreshNotice}</span>
            </span>
            <button
              type="button"
              onClick={onRefresh}
              className="shrink-0 rounded-full px-2.5 py-1 font-semibold text-white underline decoration-white/40 underline-offset-2 transition hover:bg-white/10 hover:decoration-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
            >
              Reintentar
            </button>
          </output>
        ) : null}

        <div className="mt-6 grid grid-cols-2 gap-2.5 sm:mt-7 sm:grid-cols-4">
          <MetricTile
            icon={<GaugeIcon className="h-3.5 w-3.5" />}
            label="Presión"
            value={`${Math.round(current.surfacePressure)} hPa`}
            detail="Superficie"
          />
          <MetricTile
            icon={<DropletIcon className="h-3.5 w-3.5" />}
            label="Humedad"
            value={`${Math.round(current.relativeHumidity)}%`}
            detail={`Nubes ${Math.round(current.cloudCover)}%`}
          />
          <MetricTile
            icon={<WindIcon className="h-3.5 w-3.5" />}
            label={`Viento ${getWindDirectionLabel(current.windDirection)}`}
            value={`${Math.round(current.windSpeed)} km/h`}
            detail={`Rachas ${Math.round(current.windGusts)} km/h`}
          />
          <MetricTile
            icon={<CloudRainIcon className="h-3.5 w-3.5" />}
            label="Lluvia"
            value={`${rainChance}%`}
            detail="Prob. hoy"
          />
        </div>
      </div>
    </article>
  );
}
