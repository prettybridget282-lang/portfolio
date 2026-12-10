"use client";

import { useEffect, useRef } from "react";

/*
  Veryfy card (her frame 893:2017, 6 Dec): she wants a vertical scroll. The
  window shows the full Veryfy landing page (Veryfy file 908:718, 1512 x 5196,
  exported at 1x) and scrolls down it section by section, pausing at each,
  then glides back to the top. The page's header (top 80px) stays pinned,
  like the real site.

  base.webp is the card with the window emptied (2x). Window inside the
  644 x 561 card: 29, 17.99, 586 x 526.02, 8px corners. That window shows
  1357px of a 1512-wide page, so the furthest scroll is page height - 1357.

  9 Dec: Bree's Footwear got the same interaction (her ask), so the motion
  lives in ScrollPageCard and both cards pass their own page, header and stops.
*/
const VIEW_H = 1357.2; // page px the window shows, for a 1512-wide page
const HOLD = 1500;
const SCROLL = 1150;
const BACK = 1500;
const EASE = "cubic-bezier(0.65, 0, 0.35, 1)";

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

type Page = {
  alt: string;
  /** The card with the window emptied (2x, 1288 x 1122). */
  base: string;
  /** The full page, 1512 wide. */
  src: string;
  pageH: number;
  /** Top px of the page that stay pinned (the site's sticky header). */
  header: number;
  /** Page px to pause at; each lines a section up under the header. */
  stops: number[];
};

export function ScrollPageCard({ alt, base, src, pageH, header, stops }: Page) {
  const pageRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let alive = true;
    const el = pageRef.current!;
    const at = (y: number) => `translate3d(0, ${(-y / pageH) * 100}%, 0)`;
    (async () => {
      await el.decode().catch(() => {});
      let y = 0;
      while (alive) {
        for (const next of [...stops.slice(1), 0]) {
          await wait(HOLD);
          if (!alive) return;
          const a = el.animate([{ transform: at(y) }, { transform: at(next) }], {
            duration: next === 0 ? BACK : SCROLL,
            easing: EASE,
            fill: "forwards",
          });
          await a.finished;
          el.style.transform = at(next);
          a.cancel();
          y = next;
        }
      }
    })();
    return () => {
      alive = false;
    };
  }, [pageH, stops]);

  return (
    <div className="relative h-full w-full">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={base} alt={alt} className="absolute inset-0 h-full w-full" />
      <div
        className="absolute overflow-hidden"
        style={{ left: "4.503%", top: "3.207%", width: "90.994%", height: "93.765%", borderRadius: "1.365% / 1.521%" }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img ref={pageRef} src={src} alt="" className="absolute left-0 top-0 w-full" style={{ willChange: "transform" }} />
        {/* Pinned header: the same image, clipped to its top. */}
        <div className="absolute inset-x-0 top-0 overflow-hidden" style={{ height: `${(header / VIEW_H) * 100}%` }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} alt="" className="absolute left-0 top-0 w-full" />
        </div>
      </div>
    </div>
  );
}

const VERYFY_STOPS = [0, 764, 1560, 2380, 3318, 3839];

export function VeryfyCard({ alt }: { alt: string }) {
  return <ScrollPageCard alt={alt} base="/work/grid/veryfy/base.webp" src="/work/grid/veryfy/page.webp" pageH={5196} header={80} stops={VERYFY_STOPS} />;
}

/*
  Bree's Footwear: her live store's homepage (promo/desktop-full.jpg, 1920 x 5683, resized to 1512 x 4475) on
  the store's olive #56613A. Pinned: the delivery bar + header (top 132px; the store's header is sticky).
  Stops line up Shop by style, New in, Why flats, then the end (Bestsellers → footer); max 4475 − 1357 = 3118.
*/
const BREES_STOPS = [0, 714, 1494, 2165, 3118];

export function BreesFootwearCard({ alt }: { alt: string }) {
  return <ScrollPageCard alt={alt} base="/work/grid/brees-footwear/base.webp" src="/work/grid/brees-footwear/page.webp" pageH={4475} header={132} stops={BREES_STOPS} />;
}
