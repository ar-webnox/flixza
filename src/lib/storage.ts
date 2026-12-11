"use client";

import { useSyncExternalStore } from "react";

/* ───────────────────────── Storage health ───────────────────────── */

let blocked = false;
let probed = false;
const blockedListeners = new Set<() => void>();

function setBlocked(v: boolean) {
  if (blocked === v) return;
  blocked = v;
  blockedListeners.forEach((l) => l());
}

function probe() {
  if (probed) return;
  probed = true;
  try {
    localStorage.setItem("__flixza_probe__", "1");
    localStorage.removeItem("__flixza_probe__");
  } catch {
    blocked = true;
  }
}

/** True when the browser refuses to persist data (private mode, blocked cookies, quota). */
export function isStorageBlocked(): boolean {
  probe();
  return blocked;
}

export function useStorageBlocked(): boolean {
  return useSyncExternalStore(
    (cb) => {
      blockedListeners.add(cb);
      return () => {
        blockedListeners.delete(cb);
      };
    },
    () => {
      probe();
      return blocked;
    },
    () => false,
  );
}

/* ───────────────────────── Persisted store factory ───────────────────────── */

/**
 * A localStorage-backed value with a stable snapshot, cross-tab sync and defensive parsing.
 * `validate` receives the parsed JSON and must return a well-formed value (or throw to use the fallback).
 */
export function createPersisted<T>(key: string, fallback: T, validate: (raw: unknown) => T) {
  const listeners = new Set<() => void>();
  let cache: T | undefined;
  const emit = () => listeners.forEach((l) => l());

  function get(): T {
    if (cache !== undefined) return cache;
    try {
      const raw = localStorage.getItem(key);
      cache = raw === null ? fallback : validate(JSON.parse(raw));
    } catch {
      cache = fallback;
    }
    return cache as T;
  }

  function set(next: T | ((current: T) => T)) {
    const value = typeof next === "function" ? (next as (c: T) => T)(get()) : next;
    cache = value;
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      setBlocked(true);
    }
    emit();
  }

  function subscribe(cb: () => void) {
    listeners.add(cb);
    const onStorage = (e: StorageEvent) => {
      if (e.key === key || e.key === null) {
        cache = undefined;
        cb();
      }
    };
    window.addEventListener("storage", onStorage);
    return () => {
      listeners.delete(cb);
      window.removeEventListener("storage", onStorage);
    };
  }

  function use(): T {
    return useSyncExternalStore(subscribe, get, () => fallback);
  }

  return { get, set, use };
}

export const validateStrings = (raw: unknown): string[] => (Array.isArray(raw) ? raw.filter((x): x is string => typeof x === "string") : []);
