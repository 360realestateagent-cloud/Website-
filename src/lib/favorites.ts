import { useMemo, useSyncExternalStore } from "react";

const STORAGE_KEY = "360-real-estate:favorites";
const CHANGE_EVENT = "360-real-estate:favorites-change";
const PROPERTY_ID = /^[\da-f]{8}-(?:[\da-f]{4}-){3}[\da-f]{12}$/i;

function subscribe(onChange: () => void) {
  function onStorage(event: StorageEvent) {
    if (event.key === STORAGE_KEY || event.key === null) onChange();
  }
  window.addEventListener("storage", onStorage);
  window.addEventListener(CHANGE_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(CHANGE_EVENT, onChange);
  };
}

function readFavorites() {
  try {
    return window.localStorage.getItem(STORAGE_KEY) ?? "[]";
  } catch {
    return "[]";
  }
}

function parseFavorites(value: string | null): string[] {
  try {
    const ids: unknown = JSON.parse(value ?? "[]");
    if (!Array.isArray(ids)) return [];
    return [
      ...new Set(ids.filter((id): id is string => typeof id === "string" && PROPERTY_ID.test(id))),
    ];
  } catch {
    return [];
  }
}

export function useFavoriteIds() {
  const value = useSyncExternalStore(subscribe, readFavorites, () => null);
  return useMemo(() => (value === null ? null : parseFavorites(value)), [value]);
}

export function toggleFavorite(id: string) {
  const ids = parseFavorites(window.localStorage.getItem(STORAGE_KEY));
  const next = ids.includes(id) ? ids.filter((savedId) => savedId !== id) : [id, ...ids];
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  window.dispatchEvent(new Event(CHANGE_EVENT));
}
