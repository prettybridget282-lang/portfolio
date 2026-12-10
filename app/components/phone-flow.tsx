"use client";

import { useEffect, useRef } from "react";

/*
  A phone in a card that plays through app screens like a prototype video.
  Used by the Tapah and Medi-Guard cards.

  Every screen stays mounted; changes only move or fade them, so nothing is
  reloaded mid-change and there is no flicker. Plays only while the card is
  on screen (like her reference, abdullahihabiba.com), and stays still for
  people who ask for reduced motion.

  Screen box inside the 644 x 561 card, in card px: x, y, 181 x 395, 24px
  corners. Screens are 4x exports (724 x 1580 or close).
*/
export type Step = {
  to: number;
  how: "push" | "back" | "fade";
  hold?: number; // ms to stay on the current screen before this change
  tap?: [number, number]; // optional tap marker, in the 181 x 395 screen
};

const PUSH = 650;
const FADE = 380;
const EASE = "cubic-bezier(0.32, 0.72, 0, 1)";

export function PhoneFlow({
  alt,
  base,
  screens,
  steps,
  x,
  y,
  statusBar = false,
}: {
  alt: string;
  base: string;
  screens: string[];
  steps: Step[];
  x: number;
  y: number;
  statusBar?: boolean;
}) {
  const boxRef = useRef<HTMLDivElement>(null);
  const imgs = useRef<(HTMLImageElement | null)[]>([]);
  const tapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let alive = true;
    let visible = false;
    let wake: (() => void) | null = null;
    const io = new IntersectionObserver(
      ([e]) => {
        visible = e.isIntersecting;
        if (visible && wake) {
          wake();
          wake = null;
        }
      },
      { threshold: 0.3 },
    );
    io.observe(boxRef.current!);
    const whenVisible = () => (visible ? Promise.resolve() : new Promise<void>((r) => (wake = r)));
    const wait = async (ms: number) => {
      await new Promise((r) => setTimeout(r, ms));
      await whenVisible();
    };

    let cur = 0;
    (async () => {
      await Promise.all(imgs.current.map((el) => el?.decode().catch(() => {})));
      while (alive) {
        for (const step of steps) {
          await wait(step.hold ?? 1700);
          if (!alive) return;
          if (step.tap && tapRef.current) {
            const t = tapRef.current;
            t.style.left = `${(step.tap[0] / 181) * 100}%`;
            t.style.top = `${(step.tap[1] / 395) * 100}%`;
            await t.animate(
              [
                { opacity: 0, transform: "translate(-50%,-50%) scale(0.6)" },
                { opacity: 1, transform: "translate(-50%,-50%) scale(1)", offset: 0.35 },
                { opacity: 1, transform: "translate(-50%,-50%) scale(0.85)", offset: 0.6 },
                { opacity: 0, transform: "translate(-50%,-50%) scale(1.25)" },
              ],
              { duration: 620, easing: "ease-out" },
            ).finished;
            if (!alive) return;
          }
          const from = imgs.current[cur]!;
          const to = imgs.current[step.to]!;
          to.style.zIndex = "2";
          from.style.zIndex = "1";
          if (step.how === "fade") {
            await to.animate([{ opacity: 0 }, { opacity: 1 }], { duration: FADE, easing: "ease-out" }).finished;
            to.style.opacity = "1";
          } else {
            const dir = step.how === "push" ? 1 : -1;
            to.style.opacity = "1";
            const a = to.animate([{ transform: `translateX(${dir * 100}%)` }, { transform: "translateX(0)" }], { duration: PUSH, easing: EASE });
            from.animate(
              [
                { transform: "translateX(0)", filter: "brightness(1)" },
                { transform: `translateX(${-dir * 28}%)`, filter: "brightness(0.8)" },
              ],
              { duration: PUSH, easing: EASE, fill: "forwards" },
            );
            await a.finished;
          }
          if (!alive) return;
          from.style.opacity = "0";
          from.style.zIndex = "0";
          from.getAnimations().forEach((g) => g.cancel());
          to.style.zIndex = "1";
          cur = step.to;
        }
      }
    })();
    return () => {
      alive = false;
      io.disconnect();
    };
  }, [steps]);

  return (
    <div className="relative h-full w-full">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={base} alt={alt} className="absolute inset-0 h-full w-full" />
      <div
        ref={boxRef}
        className="absolute overflow-hidden [container-type:inline-size]"
        style={{ left: `${(x / 644) * 100}%`, top: `${(y / 561) * 100}%`, width: "28.106%", height: "70.41%", borderRadius: "13.26% / 6.08%" }}
      >
        {screens.map((src, i) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={src}
            ref={(el) => {
              imgs.current[i] = el;
            }}
            src={src}
            alt=""
            className="absolute inset-0 h-full w-full object-cover"
            style={{ opacity: i === 0 ? 1 : 0, zIndex: i === 0 ? 1 : 0, willChange: "transform, opacity" }}
          />
        ))}

        {statusBar && (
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
        )}
        {/* The island stays put while screens change. */}
        <div
          className="pointer-events-none absolute z-10 rounded-full bg-black"
          style={{ left: "35.91%", top: "1.266%", width: "28.73%", height: "3.797%" }}
        />
        <div
          ref={tapRef}
          className="pointer-events-none absolute z-20 rounded-full border border-white/80 bg-black/25 opacity-0 shadow-[0_0_0_4px_rgba(0,0,0,0.08)]"
          style={{ width: "13%", aspectRatio: "1" }}
        />
      </div>
    </div>
  );
}
