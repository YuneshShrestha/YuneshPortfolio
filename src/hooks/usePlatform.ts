"use client";

import { useSyncExternalStore } from "react";
import { detectPlatform, isPlatform } from "@/lib/platform";
import type { Platform } from "@/types/os";

const STORAGE_KEY = "yos-platform";
const QUERY_KEY = "os";
const listeners = new Set<() => void>();
let detected: Platform | null = null;

function getDetected(): Platform {
  detected ??= detectPlatform(navigator as Navigator & { userAgentData?: { platform?: string } });
  return detected;
}

function getOverride(): Platform | null {
  const fromQuery = new URLSearchParams(window.location.search).get(QUERY_KEY);
  if (isPlatform(fromQuery)) return fromQuery;
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return isPlatform(stored) ? stored : null;
  } catch {
    return null;
  }
}

function subscribe(onChange: () => void) {
  listeners.add(onChange);
  window.addEventListener("storage", onChange);
  return () => {
    listeners.delete(onChange);
    window.removeEventListener("storage", onChange);
  };
}

/** Chooses the OS look. `null` clears the choice and returns to the detected OS. */
export function setPlatformOverride(platform: Platform | null) {
  try {
    if (platform) localStorage.setItem(STORAGE_KEY, platform);
    else localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Storage unavailable: the choice cannot persist.
  }
  const url = new URL(window.location.href);
  if (url.searchParams.has(QUERY_KEY)) {
    url.searchParams.delete(QUERY_KEY);
    window.history.replaceState(null, "", url);
  }
  listeners.forEach((listener) => listener());
}

/** Returns `null` on the server and during hydration, since the OS is only known in the browser. */
export function usePlatform(): Platform | null {
  return useSyncExternalStore(subscribe, () => getOverride() ?? getDetected(), () => null);
}

export function useDetectedPlatform(): Platform | null {
  return useSyncExternalStore(subscribe, getDetected, () => null);
}

export function usePlatformOverride(): Platform | null {
  return useSyncExternalStore(subscribe, getOverride, () => null);
}
