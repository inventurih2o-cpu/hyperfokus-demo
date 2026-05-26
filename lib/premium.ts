"use client";

import { useSyncExternalStore } from "react";

const STORAGE_KEY = "hyperfokus_premium";

// Listeners for premium state changes
const listeners = new Set<() => void>();

function emitChange() {
  listeners.forEach((l) => l());
}

export function isPremium(): boolean {
  if (typeof window === "undefined") return false;
  return localStorage.getItem(STORAGE_KEY) === "true";
}

export function activatePremium(): boolean {
  localStorage.setItem(STORAGE_KEY, "true");
  emitChange();
  return true;
}

export function resetPremium(): void {
  localStorage.removeItem(STORAGE_KEY);
  emitChange();
}

function subscribe(callback: () => void) {
  listeners.add(callback);
  window.addEventListener("storage", callback);
  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", callback);
  };
}

function getSnapshot() {
  return localStorage.getItem(STORAGE_KEY) === "true";
}

function getServerSnapshot() {
  return false;
}

export function usePremium() {
  const premium = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  return { premium, activatePremium, resetPremium };
}
