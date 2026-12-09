"use client";

import { useEffect, useRef } from "react";
import { StatusBar } from "./phone-video";

/*
  The Move Naija phone in the hero (7 Dec, her ask): a complete phone, nothing
  cut off, floating like the other pieces, with the real home screen playing:
  the buses and cars drive on the map. Her old picture (move-naija-*.webp) was
  itself cut down the right side, so this replaces it.

  phone-shell.webp: silver iPhone rendered straight on (~/mediguard-mockup
  shell.html), transparent, 470 x 930 at 3x. The screen box below is that
  render's display rect, in % of the image. move-naija-home.*: 12s recording
  of ~/move-naija's home (/?skip=1, no taps), the end blended into the start
  so the loop has no jump. Recorder: ~/hero-phone/hrec.cjs. v2 (7 Dec): the first
  encode squeezed the colour range twice and looked dark; re-encoded true to the app.
*/
export function HeroPhone() {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current!;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()), { threshold: 0.1 });
    io.observe(v);
    return () => io.disconnect();
  }, []);

  return (
    <div className="relative size-full">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/hero/phone-shell.webp" alt="" className="pointer-events-none absolute inset-0 size-full" />
      <div
        className="absolute overflow-hidden bg-[#eee] [container-type:inline-size]"
        style={{ left: "7.643%", top: "3.593%", width: "84.713%", height: "92.814%", borderRadius: "14% / 6.455%" }}
      >
        <video
          ref={ref}
          className="absolute inset-0 h-full w-full object-cover"
          poster="/hero/move-naija-home-v2-poster.webp"
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden
        >
          <source src="/hero/move-naija-home-v2.webm" type="video/webm" />
          <source src="/hero/move-naija-home-v2.mp4" type="video/mp4" />
        </video>
        <StatusBar />
        <div className="absolute z-10 rounded-full bg-black" style={{ left: "33.97%", top: "1.291%", width: "32.06%", height: "4.343%" }} />
      </div>
    </div>
  );
}
