"use client";

import { useEffect, useRef } from "react";
import { useSoundOn } from "@/app/components/sound-store";

/*
  Site music (9 Dec, her ask): her "African Lofi" track, on loop, played from her
  own Sound switches (entry page "Sound On:", the speaker icon in the
  header). No visible player. The visitor pauses it; it never stops itself.

  The file is public/music/african-lofi.mp3: her Downloads/African-Lofi-Over-
  African-Lofi-Edit.mp3, re-encoded to 128k with its tags stripped.

  Browsers won't play sound before the visitor clicks or presses a key, so:
  - on the entry screen (9 Dec, her ask): turning "Sound On:" on plays it
    right there; if Sound is already on, it starts on the visitor's first
    click, tap or key on that screen, at the latest on Enter;
  - already entered this tab (the entry screen is skipped): it tries to play
    straight away, and if the browser says no, starts on the first click,
    tap or key press anywhere.
  Sound off is remembered (sound-store), so it stays off on the next visit.
*/

const SRC = "/music/african-lofi.mp3";
const VOLUME = 0.5;

export function SiteMusic() {
  const soundOn = useSoundOn();
  const soundRef = useRef(soundOn);
  soundRef.current = soundOn;

  const audio = useRef<HTMLAudioElement>(null);
  const entered = useRef(false); // past the entry screen
  const raf = useRef<number | null>(null);

  function fadeTo(target: number, ms: number, then?: () => void) {
    const a = audio.current;
    if (!a) return;
    if (raf.current) cancelAnimationFrame(raf.current);
    const from = a.volume;
    const start = performance.now();
    const step = (now: number) => {
      // The first frame's time can be a touch earlier than `start`: clamp.
      const k = Math.max(0, Math.min(1, (now - start) / ms));
      a.volume = Math.max(0, Math.min(1, from + (target - from) * k));
      if (k < 1) raf.current = requestAnimationFrame(step);
      else {
        raf.current = null;
        then?.();
      }
    };
    raf.current = requestAnimationFrame(step);
  }

  // Blocked by the browser: try again on the visitor's next click, tap or key.
  function playOnNextGesture() {
    const go = () => {
      window.removeEventListener("pointerdown", go, true);
      window.removeEventListener("keydown", go, true);
      if (soundRef.current) play();
    };
    window.addEventListener("pointerdown", go, true);
    window.addEventListener("keydown", go, true);
  }

  function play() {
    const a = audio.current;
    if (!a || !a.paused) return;
    a.volume = 0;
    a.play().then(
      () => {
        // Switched off while it was starting (the same click that started it can turn Sound off).
        if (!soundRef.current) return a.pause();
        fadeTo(VOLUME, 1500);
      },
      (err: DOMException) => {
        if (err?.name === "NotAllowedError") playOnNextGesture();
        // Anything else (e.g. the file is missing): stay quiet.
      },
    );
  }

  function pause() {
    const a = audio.current;
    if (!a || a.paused) return;
    fadeTo(0, 400, () => a.pause());
  }

  useEffect(() => {
    function onEnter() {
      entered.current = true;
      if (soundRef.current) play();
    }
    if (document.documentElement.hasAttribute("data-entered")) onEnter();
    else if (soundRef.current) play(); // entry screen: blocked until the first click/key, then plays
    window.addEventListener("portfolio:enter", onEnter);
    return () => window.removeEventListener("portfolio:enter", onEnter);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Her Sound switches, the entry screen's included: on plays (the click allows it), off pauses.
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (soundOn) play();
    else pause();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [soundOn]);

  return <audio ref={audio} src={SRC} loop preload="auto" aria-hidden="true" />;
}
