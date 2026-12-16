"use client";

import { useRef, useState, type ReactNode } from "react";
import {
  formatClockTime,
  formatDayLabel,
  formatLongDate,
  formatShortDate,
  formatTemperature,
  formatUvIndex,
} from "@/lib/format";
import { useTheme } from "@/lib/theme";
import { getWeatherInfo } from "@/lib/weather-codes";
import type {
  DailyForecast,
  HourlyForecast as HourlyForecastEntry,
  WeatherData,
} from "@/types/weather";
import { WeatherIcon } from "@/components/WeatherIcon";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  DropletIcon,
  SunIcon,
  SunriseIcon,
  SunsetIcon,
  ThermometerIcon,
  WindIcon,
} from "@/components/icons";

interface ForecastListProps {
  readonly weather: WeatherData | null;
  readonly errorMessage?: string | null;
}

interface DetailItemProps {
  readonly icon: ReactNode;
  readonly label: string;
  readonly value: string;
}

interface DayDetailsProps {
  readonly day: DailyForecast;
}

const SCROLL_BUTTON_CLASS =
  "flex h-8 w-8 items-center justify-center rounded-full border border-ink/8 bg-white/65 text-ink/60 transition hover:border-sky-300 hover:bg-white hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 active:scale-95 dark:border-white/10 dark:bg-white/5 dark:hover:border-sky-400/50 dark:hover:bg-white/10";

const FORECAST_SKELETON_HOURS = [
  "hour-1",
  "hour-2",
  "hour-3",
  "hour-4",
  "hour-5",
  "hour-6",
  "hour-7",
  "hour-8",
] as const;

const FORECAST_SKELETON_DAYS = [
  "day-1",
  "day-2",
  "day-3",
  "day-4",
  "day-5",
  "day-6",
  "day-7",
] as const;

const HOURS_SCROLL_STEP = 280;
const HOURS_SCROLL_RATIO = 0.7;

function DetailItem({ icon, label, value }: DetailItemProps) {
  return (
    <div className="flex min-w-0 items-start gap-2.5">
      <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-[10px] bg-white/75 text-ink/55 dark:bg-white/10">
        {icon}
      </span>
      <div className="min-w-0">
        <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-ink/40">
          {label}
        </p>
        <p className="mt-1 truncate text-sm font-semibold text-ink">{value}</p>
      </div>
    </div>
  );
}

function ForecastSkeleton() {
  return (
    <section
      aria-busy="true"
      aria-label="Cargando pronóstico"
      className="rounded-[34px] border border-white/80 bg-white/70 p-5 shadow-card backdrop-blur-xl sm:p-8 dark:border-white/10 dark:bg-slate-900/70"
    >
      <div className="flex items-end justify-between gap-4">
        <div className="space-y-3">
          <div className="h-3 w-20 rounded-full bg-ink/8" />
          <div className="h-8 w-48 max-w-[70vw] rounded-full bg-ink/8" />
        </div>
        <div className="h-7 w-20 rounded-full bg-ink/6" />
      </div>
      <div className="mt-8 flex gap-2 overflow-hidden">
        {FORECAST_SKELETON_HOURS.map((item) => (
          <div
            key={item}
            className="h-33 min-w-20 flex-1 animate-pulse rounded-[20px] bg-ink/5.5 motion-reduce:animate-none"
          />
        ))}
      </div>
      <div className="my-7 h-px bg-ink/7" />
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-7">
        {FORECAST_SKELETON_DAYS.map((item) => (
          <div
            key={item}
            className="h-38 animate-pulse rounded-[22px] bg-ink/5.5 motion-reduce:animate-none"
          />
        ))}
      </div>
    </section>
  );
}

function DayDetails({ day }: DayDetailsProps) {
  const info = getWeatherInfo(day.weatherCode, true);

  return (
    <div className="favorite-enter mt-4 rounded-[24px] border border-ink/6 bg-ink/3.5 p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm font-semibold text-ink">{formatLongDate(day.date)}</p>
        <span className="inline-flex items-center rounded-full border border-ink/6 bg-white/70 px-3 py-1 text-[11px] font-semibold text-ink/60 dark:border-white/10 dark:bg-white/10">
          {info.label}
        </span>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-4 sm:grid-cols-3 lg:grid-cols-6">
        <DetailItem
          icon={<ThermometerIcon className="h-4 w-4" />}
          label="Sensación"
          value={`${formatTemperature(day.apparentTemperatureMax)} / ${formatTemperature(day.apparentTemperatureMin)}`}
        />
        <DetailItem
          icon={<SunriseIcon className="h-4 w-4" />}
          label="Amanecer"
          value={formatClockTime(day.sunrise)}
        />
        <DetailItem
          icon={<SunsetIcon className="h-4 w-4" />}
          label="Atardecer"
          value={formatClockTime(day.sunset)}
        />
        <DetailItem
          icon={<SunIcon className="h-4 w-4" />}
          label="Índice UV"
          value={formatUvIndex(day.uvIndexMax)}
        />
        <DetailItem
          icon={<WindIcon className="h-4 w-4" />}
          label="Viento máx."
          value={`${Math.round(day.windSpeedMax)} km/h`}
        />
        <DetailItem
          icon={<DropletIcon className="h-4 w-4" />}
          label="Lluvia"
          value={`${Math.round(day.precipitationProbabilityMax)}%`}
        />
      </div>
    </div>
  );
}

function HourlyForecast({
  hourly,
}: {
  readonly hourly: readonly HourlyForecastEntry[];
}) {
  const hoursRef = useRef<HTMLDivElement>(null);
  const isDark = useTheme() === "dark";

  if (hourly.length === 0) return null;

  const scrollHours = (direction: 1 | -1) => {
    const container = hoursRef.current;
    if (!container) return;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    container.scrollBy({
      left:
        direction *
        Math.max(HOURS_SCROLL_STEP, container.clientWidth * HOURS_SCROLL_RATIO),
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  return (
    <div className="mt-7">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-baseline gap-2.5">
          <h3 className="text-sm font-semibold text-ink">Próximas 24 horas</h3>
          <span className="hidden text-xs text-ink/40 sm:inline">
            Desliza para explorar
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => scrollHours(-1)}
            aria-label="Ver horas anteriores"
            className={SCROLL_BUTTON_CLASS}
          >
            <ChevronLeftIcon className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollHours(1)}
            aria-label="Ver horas siguientes"
            className={SCROLL_BUTTON_CLASS}
          >
            <ChevronRightIcon className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div
        ref={hoursRef}
        role="list"
        aria-label="Pronóstico por hora"
        className="forecast-scroll -mx-1 mt-3 flex snap-x gap-2 overflow-x-auto px-1 pb-3"
      >
        {hourly.map((hour, index) => {
          const info = getWeatherInfo(hour.weatherCode, hour.isDay);
          const isNow = index === 0;
          const rainChance = Math.round(hour.precipitationProbability);

          return (
            <div
              key={hour.time}
              role="listitem"
              className={`flex min-w-20 shrink-0 snap-start flex-col items-center gap-1.5 rounded-[20px] px-2.5 py-3.5 transition-colors sm:min-w-21.5 ${
                isNow
                  ? "bg-ink text-white shadow-[0_18px_32px_-20px_rgba(20,33,43,0.8)] dark:bg-sky-600 dark:shadow-[0_18px_32px_-20px_rgba(2,132,199,0.6)]"
                  : "bg-white/55 text-ink hover:bg-white dark:bg-white/5 dark:hover:bg-white/10"
              }`}
            >
              <span
                className={`text-[11px] font-semibold uppercase tracking-[0.08em] ${
                  isNow ? "text-white/85" : "text-ink/45"
                }`}
              >
                {isNow ? "Ahora" : formatClockTime(hour.time)}
              </span>
              <WeatherIcon
                kind={info.icon}
                isDay={hour.isDay}
                variant={isNow || isDark ? "onColor" : "onLight"}
                className="h-11 w-11"
              />
              <span className="text-[17px] font-semibold leading-none tracking-tight">
                {formatTemperature(hour.temperature)}
              </span>
              <span
                className={`inline-flex items-center gap-0.5 text-[11px] font-semibold leading-none ${
                  isNow ? "text-sky-200" : "text-sky-700/75 dark:text-sky-300"
                }`}
              >
                <DropletIcon className="h-3 w-3" />
                {rainChance}%
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function DailyForecastSection({
  daily,
}: {
  readonly daily: readonly DailyForecast[];
}) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const isDark = useTheme() === "dark";
  const activeIndex = Math.min(selectedIndex, Math.max(daily.length - 1, 0));
  const selectedDay = daily[activeIndex];

  return (
    <>
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-sm font-semibold text-ink">Pronóstico de 7 días</h3>
          <span className="text-xs text-ink/45">
            Toca un día para ver sus detalles
          </span>
        </div>

        <div
          role="group"
          aria-label="Pronóstico diario"
          className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-7"
        >
          {daily.map((day, index) => {
            const isSelected = index === activeIndex;
            const info = getWeatherInfo(day.weatherCode, true);
            const isLastOddItem =
              index === daily.length - 1 && daily.length % 2 === 1;

            return (
              <button
                key={day.date}
                type="button"
                onClick={() => setSelectedIndex(index)}
                aria-pressed={isSelected}
                className={`group relative flex flex-col rounded-[22px] border p-3 text-left transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2 sm:p-4 ${
                  isSelected
                    ? "border-ink bg-ink text-white shadow-[0_22px_42px_-24px_rgba(20,33,43,0.85)] dark:border-sky-400/50 dark:bg-sky-600 dark:shadow-[0_22px_42px_-24px_rgba(2,132,199,0.55)]"
                    : "border-ink/6 bg-white/60 text-ink hover:-translate-y-0.5 hover:border-sky-300/80 hover:bg-white hover:shadow-[0_18px_35px_-24px_rgba(20,33,43,0.35)] dark:border-white/10 dark:bg-white/5 dark:hover:border-sky-400/50 dark:hover:bg-white/10 dark:hover:shadow-[0_18px_35px_-24px_rgba(0,0,0,0.6)]"
                } ${
                  isLastOddItem ? "max-lg:col-span-2 lg:col-span-1" : ""
                }`}
              >
                <span className="flex items-baseline justify-between gap-2">
                  <span className="text-sm font-semibold">
                    {formatDayLabel(day.date, index)}
                  </span>
                  <span
                    className={`shrink-0 text-[11px] font-medium ${
                      isSelected
                        ? "text-white/50 dark:text-white/75"
                        : "text-ink/40"
                    }`}
                  >
                    {formatShortDate(day.date)}
                  </span>
                </span>

                <span className="my-3 flex items-center justify-between gap-2">
                  <WeatherIcon
                    kind={info.icon}
                    variant={isSelected || isDark ? "onColor" : "onLight"}
                    className="h-11 w-11 shrink-0 sm:h-14 sm:w-14"
                  />
                  <span className="flex flex-col items-end gap-1.5">
                    <span className="text-[22px] font-semibold leading-none tracking-[-0.03em]">
                      {formatTemperature(day.temperatureMax)}
                    </span>
                    <span
                      className={`text-sm font-medium leading-none ${
                        isSelected
                          ? "text-white/50 dark:text-white/75"
                          : "text-ink/40"
                      }`}
                    >
                      {formatTemperature(day.temperatureMin)}
                    </span>
                  </span>
                </span>

                <span className="flex items-center justify-between gap-2">
                  <span
                    className={`text-[11px] font-medium ${
                      isSelected
                        ? "text-white/55 dark:text-white/80"
                        : "text-ink/45"
                    }`}
                  >
                    Lluvia
                  </span>
                  <span
                    className={`inline-flex shrink-0 items-center gap-0.5 text-[11px] font-semibold ${
                      isSelected ? "text-sky-200" : "text-sky-700/75 dark:text-sky-300"
                    }`}
                  >
                    <DropletIcon className="h-3 w-3" />
                    {Math.round(day.precipitationProbabilityMax)}%
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {selectedDay ? <DayDetails day={selectedDay} /> : null}
    </>
  );
}

export function ForecastList({ weather, errorMessage }: ForecastListProps) {
  if (!weather) {
    if (errorMessage) return null;
    return <ForecastSkeleton />;
  }

  const { hourly, daily } = weather;

  return (
    <section
      aria-labelledby="forecast-title"
      className="rounded-[34px] border border-white/80 bg-white/70 p-5 shadow-card backdrop-blur-xl sm:p-8 dark:border-white/10 dark:bg-slate-900/70"
    >
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-ink/45">
            Pronóstico
          </p>
          <h2
            id="forecast-title"
            className="mt-1.5 font-display text-[32px] leading-none tracking-[-0.01em] text-ink sm:text-[38px]"
          >
            Lo que viene
          </h2>
        </div>
        <span className="inline-flex items-center rounded-full border border-ink/8 bg-white/60 px-3.5 py-1.5 text-xs font-semibold text-ink/55 dark:border-white/10 dark:bg-white/10">
          7 días
        </span>
      </div>

      <HourlyForecast hourly={hourly} />

      <div className="my-7 h-px bg-ink/7" />

      <DailyForecastSection daily={daily} />
    </section>
  );
}
