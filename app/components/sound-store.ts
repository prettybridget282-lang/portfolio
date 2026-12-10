"use client";

import { useSyncExternalStore } from "react";

/*
  The Sound on/off setting, shared by the opening screen's "Sound On:" switch
  and the speaker icon in the header. Remembered in localStorage. On by
  default, as in her frames. Nothing plays yet: there is no sound file. When
  there is one, read useSoundOn() wherever it plays.
*/
const KEY = "sound";
const listeners = new Set<() => void>();

function read() {
  try {
    return localStorage.getItem(KEY) !== "off";
  } catch {
    return true;
  }
}

function subscribe(onChange: () => void) {
  listeners.add(onChange);
  // Another tab changing it.
  const onStorage = (e: StorageEvent) => e.key === KEY && onChange();
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(onChange);
    window.removeEventListener("storage", onStorage);
  };
}

export function useSoundOn() {
  return useSyncExternalStore(subscribe, read, () => true);
}

export function toggleSound() {
  try {
    localStorage.setItem(KEY, read() ? "off" : "on");
  } catch {
    // Storage blocked: the switch can't remember, so it stays as it is.
  }
  listeners.forEach((l) => l());
}
