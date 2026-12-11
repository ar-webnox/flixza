"use client";

import { useSyncExternalStore } from "react";

export interface ToastItem {
  id: number;
  message: string;
  actionLabel?: string;
  onAction?: () => void;
}

const MAX_VISIBLE = 3;
const LIFETIME_MS = 4500;
let items: ToastItem[] = [];
let nextId = 1;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());

export function dismissToast(id: number) {
  const next = items.filter((t) => t.id !== id);
  if (next.length !== items.length) {
    items = next;
    emit();
  }
}

/** Show a transient message, optionally with one action such as Undo. */
export function showToast(message: string, action?: { label: string; run: () => void }): number {
  const id = nextId++;
  items = [...items, { id, message, actionLabel: action?.label, onAction: action?.run }].slice(-MAX_VISIBLE);
  emit();
  setTimeout(() => dismissToast(id), LIFETIME_MS);
  return id;
}

const EMPTY: ToastItem[] = [];
export function useToasts(): ToastItem[] {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => {
        listeners.delete(cb);
      };
    },
    () => items,
    () => EMPTY,
  );
}
