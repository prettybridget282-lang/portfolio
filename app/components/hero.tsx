import type React from "react";
import Image from "next/image";
import { heroEyebrow, heroName, heroStatement } from "@/lib/content";

/*
  Her hero, from "Hero / light — clarity" (691:2740) and "Hero / dark — clarity"
  (691:3697) on the Design page, 2 Dec.

  Two layers:
    1. the artwork — her faded square grid plus the collage around the name
       (tool tiles, wireframes, the Move Naija phone, the code window and the
       six cursor tags) — exported from each frame at 2x, text left out. The
       collage runs past the frame's sides (the wireframe on the left, the
       phone on the right), so the export does too, on her background colour;
    2. the real text and the View my work button.

  Her hero is 1440 x 733 below the 68px header. As before, it fills the screen
  (never shorter than 733px) and everything is placed from its middle, so on a
  frame-sized screen it is her frame exactly and on any other it stays centred.
  Below 1180px wide the artwork would crowd the name, so it's left out there.
*/
const W = 1440;
const MIDDLE = 366.5; // half of 733

// Where the artwork sits in her 1440 x 733 hero, and where the text block starts.
const ART = { x: -79, y: 0, w: 1599, h: 813 };
const TEXT_TOP = 224; // her "Positioning — design and build"

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-surface px-4 pb-28 pt-24 font-dm wide:h-[max(733px,calc(100svh-68px))] wide:p-0"
      style={{ "--text-top": `calc(50% + ${TEXT_TOP - MIDDLE}px)` } as React.CSSProperties}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute hidden wide:block"
        style={{ left: `calc(50% + ${ART.x - W / 2}px)`, top: `calc(50% + ${ART.y - MIDDLE}px)`, width: ART.w, height: ART.h }}
      >
        <Image src="/hero/hero-light.webp" alt="" fill unoptimized priority className="show-light" />
        <Image src="/hero/hero-dark.webp" alt="" fill unoptimized priority className="show-dark" />
      </div>

      {/* 16px between the three lines, 78px down to the button. */}
      <div className="relative flex flex-col items-center text-center wide:absolute wide:inset-x-0 wide:top-[var(--text-top)]">
        <p className="text-sm font-semibold leading-5 tracking-[-0.5px] text-subtle sm:text-base sm:leading-[22px] sm:tracking-[-1px]">
          {heroEyebrow}
        </p>
        <h1 className="mt-4 text-[52px] font-bold leading-[56px] tracking-[-3px] text-fg sm:text-[80px] sm:leading-[84px] sm:tracking-[-5px] wide:text-[112px] wide:leading-[112px] wide:tracking-[-6px]">
          {heroName}
        </h1>
        <p className="mt-4 max-w-[680px] text-base leading-6 tracking-[-0.5px] text-statement sm:text-xl sm:leading-[22px] sm:tracking-[-1px]">
          {heroStatement}
        </p>

        <a
          href="#work"
          className="mt-12 inline-flex items-center gap-2 rounded-xl bg-fg px-6 py-[15px] text-base leading-[22px] tracking-[-1px] text-surface wide:mt-[78px]"
        >
          View my work
          {/* Her "Iconex/Filled/Down" */}
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
            <path d="M9 3.5V14.5M9 14.5L5 10.5M9 14.5L13 10.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
      </div>
    </section>
  );
}
