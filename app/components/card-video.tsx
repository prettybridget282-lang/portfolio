"use client";

import { useEffect, useRef } from "react";

/*
  A whole work card as one video, phone included, the way abdullahihabiba.com
  builds her covers: the phone is rendered with the screen inside it, so frame,
  shadow and screen are one sharp picture. Plays only while on screen; people
  who ask for reduced motion see the poster, still.
*/
export function CardVideo({ alt, src, poster }: { alt: string; src: { webm: string; mp4: string }; poster: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current!;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()), { threshold: 0.3 });
    io.observe(v);
    return () => io.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      className="absolute inset-0 h-full w-full object-cover"
      poster={poster}
      muted
      loop
      playsInline
      preload="metadata"
      role="img"
      aria-label={alt}
    >
      <source src={src.webm} type="video/webm" />
      <source src={src.mp4} type="video/mp4" />
    </video>
  );
}
