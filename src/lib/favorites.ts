"use client";

import { useSyncExternalStore } from "react";
import type { AnimeSuggestion } from "@/lib/anilist";

const STORAGE_KEY = "sama-anime:favorites:anilist";
const EMPTY_FAVORITES = "[]";
const STORAGE_UNAVAILABLE = "__storage-unavailable__";
const SERVER_SNAPSHOT = "__server-snapshot__";
const FAVORITES_EVENT = "sama-anime:favorites-change";

function subscribe(onStoreChange: () => void) {
  const notify = () => onStoreChange();
  window.addEventListener("storage", notify);
  window.addEventListener(FAVORITES_EVENT, notify);

  return () => {
    window.removeEventListener("storage", notify);
    window.removeEventListener(FAVORITES_EVENT, notify);
  };
}

function getSnapshot() {
  try {
    return window.localStorage.getItem(STORAGE_KEY) ?? EMPTY_FAVORITES;
  } catch {
    return STORAGE_UNAVAILABLE;
  }
}

function getServerSnapshot() {
  return SERVER_SNAPSHOT;
}

function parseFavorites(snapshot: string): AnimeSuggestion[] {
  if (snapshot === STORAGE_UNAVAILABLE || snapshot === SERVER_SNAPSHOT) {
    return [];
  }

  try {
    const value: unknown = JSON.parse(snapshot);
    if (!Array.isArray(value)) {
      return [];
    }

    return value.filter(isAnimeSuggestion);
  } catch {
    return [];
  }
}

function isAnimeSuggestion(value: unknown): value is AnimeSuggestion {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  const anime = value as Partial<AnimeSuggestion>;
  return (
    typeof anime.id === "number" &&
    Number.isInteger(anime.id) &&
    anime.id > 0 &&
    typeof anime.title === "string" &&
    (typeof anime.imageUrl === "string" || anime.imageUrl === null) &&
    (anime.bannerUrl === undefined ||
      typeof anime.bannerUrl === "string" ||
      anime.bannerUrl === null) &&
    (typeof anime.score === "number" || anime.score === null) &&
    (typeof anime.year === "number" || anime.year === null) &&
    (typeof anime.episodes === "number" || anime.episodes === null) &&
    (typeof anime.synopsis === "string" || anime.synopsis === null) &&
    Array.isArray(anime.genres) &&
    anime.genres.every((genre) => typeof genre === "string") &&
    (typeof anime.status === "string" || anime.status === null) &&
    (typeof anime.trailerUrl === "string" || anime.trailerUrl === null)
  );
}

export function useFavorites() {
  const snapshot = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );

  return {
    favorites: parseFavorites(snapshot),
    available: snapshot !== STORAGE_UNAVAILABLE,
    hydrated: snapshot !== SERVER_SNAPSHOT,
  };
}

export function toggleFavorite(anime: AnimeSuggestion) {
  const current = parseFavorites(getSnapshot());
  const exists = current.some((favorite) => favorite.id === anime.id);
  const updated = exists
    ? current.filter((favorite) => favorite.id !== anime.id)
    : [...current, anime];

  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  window.dispatchEvent(new Event(FAVORITES_EVENT));
}
