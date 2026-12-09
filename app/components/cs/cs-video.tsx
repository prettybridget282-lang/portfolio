"use client";

import { useEffect, useRef } from "react";

/**
 * A case-study video. Silent loops (the prototype recording) play while on screen and pause off it.
 * A narrated film (sound) starts muted on screen with the player's controls, so a visitor can turn
 * the sound on; it never plays sound by itself. Reduced motion keeps the poster.
 */
export function CsVideo({ webm, mp4, poster, label, sound, fit = "cover" }: { webm?: string; mp4: string; poster: string; label: string; sound?: boolean; fit?: "cover" | "contain" }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current!;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        if (!sound || v.muted) v.play().catch(() => {});
      } else v.pause();
    }, { threshold: 0.25 });
    io.observe(v);
    return () => io.disconnect();
  }, [sound]);
  return (
    <video
      ref={ref}
      className={`block size-full ${fit === "contain" ? "object-contain" : "object-cover"}`}
      poster={poster}
      muted
      loop={!sound}
      controls={sound}
      playsInline
      preload="metadata"
      aria-label={label}
      role={sound ? undefined : "img"}
    >
      {webm && <source src={webm} type="video/webm" />}
      <source src={mp4} type="video/mp4" />
    </video>
  );
}
