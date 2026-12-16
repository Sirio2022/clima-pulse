"use client";

import { useSyncExternalStore } from "react";
import { isCity } from "@/lib/guards";
import type { City } from "@/types/weather";

export const FAVORITES_STORAGE_KEY = "clima-pulse:favorites:v1";

const EMPTY_FAVORITES: City[] = [];
const listeners = new Set<() => void>();
let cachedFavorites: City[] | null = null;

function uniqueCities(cities: City[]): City[] {
  const seen = new Set<number>();
  const unique: City[] = [];
  for (const city of cities) {
    if (seen.has(city.id)) continue;
    seen.add(city.id);
    unique.push(city);
  }
  return unique;
}

function readStoredFavorites(): City[] {
  if (typeof window === "undefined") return EMPTY_FAVORITES;
  if (cachedFavorites !== null) return cachedFavorites;
  try {
    const raw = window.localStorage.getItem(FAVORITES_STORAGE_KEY);
    if (!raw) {
      cachedFavorites = EMPTY_FAVORITES;
      return cachedFavorites;
    }
    const parsed: unknown = JSON.parse(raw);
    cachedFavorites = Array.isArray(parsed)
      ? uniqueCities(parsed.filter(isCity))
      : EMPTY_FAVORITES;
    return cachedFavorites;
  } catch {
    cachedFavorites = EMPTY_FAVORITES;
    return cachedFavorites;
  }
}

function emitChange(): void {
  listeners.forEach((listener) => listener());
}

function writeFavorites(next: City[]): void {
  cachedFavorites = next;
  try {
    window.localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(next));
  } catch {
    // El almacenamiento puede no estar disponible (modo privado o cuota llena).
    // Mantenemos los favoritos en memoria durante esta sesión.
  }
  emitChange();
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  const handleStorage = (event: StorageEvent) => {
    if (event.key !== FAVORITES_STORAGE_KEY && event.key !== null) return;
    cachedFavorites = null;
    emitChange();
  };
  window.addEventListener("storage", handleStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", handleStorage);
  };
}

function getSnapshot(): City[] {
  return readStoredFavorites();
}

function getServerSnapshot(): City[] {
  return EMPTY_FAVORITES;
}

export function useFavorites(): City[] {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

export function toggleFavorite(city: City): void {
  const current = readStoredFavorites();
  const exists = current.some((favorite) => favorite.id === city.id);
  writeFavorites(
    exists
      ? current.filter((favorite) => favorite.id !== city.id)
      : [...current, city],
  );
}

export function removeFavorite(cityId: number): void {
  const current = readStoredFavorites();
  if (!current.some((favorite) => favorite.id === cityId)) return;
  writeFavorites(current.filter((favorite) => favorite.id !== cityId));
}
