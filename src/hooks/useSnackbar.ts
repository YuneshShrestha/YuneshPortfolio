"use client";

import { useSyncExternalStore } from "react";

export type SnackbarState = {
  id: number;
  message: string;
};

const DEFAULT_DURATION_MS = 4000;
const listeners = new Set<() => void>();
let current: SnackbarState | null = null;
let timer: ReturnType<typeof setTimeout> | null = null;
let nextId = 0;

function notify() {
  listeners.forEach((listener) => listener());
}

function subscribe(onChange: () => void) {
  listeners.add(onChange);
  return () => {
    listeners.delete(onChange);
  };
}

/** Shows a transient notification banner at the bottom of the viewport. */
export function showSnackbar(message: string, durationMs = DEFAULT_DURATION_MS) {
  if (timer) clearTimeout(timer);
  current = { id: ++nextId, message };
  notify();
  timer = setTimeout(() => {
    timer = null;
    current = null;
    notify();
  }, durationMs);
}

/** Hides the currently visible snackbar, if any. */
export function dismissSnackbar() {
  if (timer) {
    clearTimeout(timer);
    timer = null;
  }
  if (!current) return;
  current = null;
  notify();
}

export function useSnackbar(): SnackbarState | null {
  return useSyncExternalStore(subscribe, () => current, () => null);
}
