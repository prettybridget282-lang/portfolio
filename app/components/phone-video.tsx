"use client";

import { useEffect, useRef } from "react";

/*
  A phone in a card playing a real screen recording of the app (her reference:
  abdullahihabiba.com's work cards). The video only plays while the card is
  on screen and pauses when it leaves, like hers. People who ask for reduced
  motion see the first frame, still.

  Screen box inside the 644 x 561 card, in card px: x, y, 181 x 395, 24px
  corners. The island (and, when the app has none, a status bar) sit on top.
*/
export function PhoneVideo({
  alt,
  base,
  src,
  poster,
  x,
  y,
  statusBar = false,
}: {
  alt: string;
  base: string;
  src: { webm: string; mp4: string };
  poster: string;
  x: number;
  y: number;
  statusBar?: boolean;
}) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current!;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()), { threshold: 0.3 });
    io.observe(v);
    return () => io.disconnect();
  }, []);

  return (
    <div className="relative h-full w-full">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={base} alt={alt} className="absolute inset-0 h-full w-full" />
      <div
        className="absolute overflow-hidden [container-type:inline-size]"
        style={{ left: `${(x / 644) * 100}%`, top: `${(y / 561) * 100}%`, width: "28.106%", height: "70.41%", borderRadius: "13.26% / 6.08%" }}
      >
        <video
          ref={ref}
          className="absolute inset-0 h-full w-full object-cover"
          poster={poster}
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden
        >
          <source src={src.webm} type="video/webm" />
          <source src={src.mp4} type="video/mp4" />
        </video>
        {statusBar && <StatusBar />}
        <Island />
      </div>
    </div>
  );
}

export function Island() {
  return (
    <div
      className="pointer-events-none absolute z-10 rounded-full bg-black"
      style={{ left: "35.91%", top: "1.266%", width: "28.73%", height: "3.797%" }}
    />
  );
}

/** iPhone status bar (her splash's 902:324), drawn in code so it stays sharp. */
export function StatusBar() {
  return (
    <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[5.82%] text-[#111]">
      <span className="absolute font-semibold leading-none" style={{ left: "7.7%", top: "38%", fontSize: "4.6cqw" }}>
        9:41
      </span>
      <svg className="absolute" style={{ left: "73.5%", top: "34%", width: "19.3%" }} viewBox="0 0 35 7" fill="currentColor" aria-hidden>
        <rect x="0" y="4.6" width="1.7" height="2.4" rx="0.5" />
        <rect x="2.6" y="3.2" width="1.7" height="3.8" rx="0.5" />
        <rect x="5.2" y="1.7" width="1.7" height="5.3" rx="0.5" />
        <rect x="7.8" y="0" width="1.7" height="7" rx="0.5" />
        <path d="M16 1.1a6.4 6.4 0 0 1 4.3 1.6l.7-.7A7.4 7.4 0 0 0 16 0a7.4 7.4 0 0 0-5 2l.7.7A6.4 6.4 0 0 1 16 1.1Zm0 2.2a4.2 4.2 0 0 1 2.8 1.1l.7-.7A5.2 5.2 0 0 0 16 2.2a5.2 5.2 0 0 0-3.5 1.4l.7.7A4.2 4.2 0 0 1 16 3.3Zm0 2.2c.5 0 .9.2 1.3.5L16 7l-1.3-1c.4-.3.8-.5 1.3-.5Z" />
        <rect x="22.6" y="0.4" width="11" height="6.2" rx="1.8" fill="none" stroke="currentColor" strokeWidth="0.7" opacity="0.4" />
        <rect x="23.8" y="1.6" width="8.6" height="3.8" rx="1" />
        <path d="M34.2 2.5v2a1.1 1.1 0 0 0 0-2Z" opacity="0.4" />
      </svg>
    </div>
  );
}
