"use client";

import { useRef, useState } from "react";
import { heroTabs, heroTags } from "@/lib/content";

/*
  Her hero, from Figma Approved screens (light 131:240, dark 134:915; the
  other six frames are the same layout with the other three headlines).

  Desktop follows her 1440 x 990 frame (updated 18 Nov): tab track, 40px
  gap, then the 661px headline, with everything centred up and down. Her call:
  the hero fills the screen rather than always being 990px tall, so Scroll
  stays visible on shorter laptops. On a screen 990px tall it is her frame
  exactly. It never gets shorter than 575px, her earlier frame height.

  Every position is measured from the hero's middle (495px down her frame),
  so the layout holds together at any screen height. The cursor tags sit at
  her Figma coordinates, measured from the headline's centre line, so they
  stay around the headline on any screen wide enough to hold them.

  Phones use the numbers from her phone frame (124:97 on the Design page):
  headline 40/48, tabs 14px.
*/
// The centre of her headline column in the Figma frame. The column sits at
// x 404 with a width of 661, so its centre is 734.5, not the frame's 720.
// The page centres the column exactly and measures the tags from the
// column's centre, so each tag keeps its place next to the words.
const CENTRE = 734.5;
// Half her frame's height: the line everything is measured from, up and down.
const MIDDLE = 495;

const radius = { tl: "0 20px 20px 20px", tr: "20px 0 20px 20px", br: "20px 20px 0 20px", bl: "20px 20px 20px 0" };

export function Hero() {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  // Arrow keys move between tabs, as screen reader users expect of a tablist.
  function onKeyDown(e: React.KeyboardEvent) {
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = (active + step + heroTabs.length) % heroTabs.length;
    setActive(next);
    tabRefs.current[next]?.focus();
  }

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-surface px-4 font-dm pb-24 pt-16 lg:h-[calc(100svh-76px)] lg:min-h-[575px] lg:px-0 lg:pb-0 lg:pt-[calc(max(575px,100svh_-_76px)/2_-_160px)]"
    >
      <div className="relative z-10 mx-auto flex max-w-[661px] flex-col items-center gap-10">
        <div
          role="tablist"
          aria-label="Who's reading"
          onKeyDown={onKeyDown}
          className="flex max-w-full gap-1.5 overflow-x-auto rounded-full bg-track p-1"
        >
          {heroTabs.map((tab, i) => {
            const selected = i === active;
            return (
              <button
                key={tab.id}
                ref={(el) => {
                  tabRefs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`hero-tab-${tab.id}`}
                aria-selected={selected}
                aria-controls="hero-panel"
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(i)}
                className={`shrink-0 cursor-pointer whitespace-nowrap rounded-full px-3 py-2.5 text-sm leading-[22px] tracking-[-1px] sm:text-lg ${
                  selected ? "bg-primary text-on-primary" : "text-tab-muted"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <h1
          id="hero-panel"
          role="tabpanel"
          aria-labelledby={`hero-tab-${heroTabs[active].id}`}
          className="text-center text-[40px] font-bold leading-[48px] tracking-[-2px] text-fg lg:text-[64px] lg:leading-[72px] lg:tracking-[-4px]"
        >
          {heroTabs[active].headline}
        </h1>
      </div>

      {/* Cursor tags: decoration, so hidden from screen readers. Shown only
          where the screen is wide enough to hold her layout without them
          running off the edge. */}
      <div aria-hidden="true" className="hidden min-[1100px]:block">
        {heroTags.map((tag) => (
          <div key={tag.label}>
            <span
              className="absolute whitespace-nowrap px-4 py-2 text-lg leading-[22px] tracking-[-1px] text-on-primary"
              style={{
                left: `calc(50% + ${tag.x - CENTRE}px)`,
                top: `calc(50% + ${tag.y - MIDDLE}px)`,
                background: tag.color,
                borderRadius: radius[tag.corner],
              }}
            >
              {tag.label}
            </span>
            <svg
              className="absolute"
              width="20"
              height="20"
              viewBox="0 0 20 20"
              style={{ left: `calc(50% + ${tag.arrow.x - CENTRE}px)`, top: `calc(50% + ${tag.arrow.y - MIDDLE}px)` }}
            >
              <path d={tag.arrow.d} fill={tag.color} stroke={tag.color} strokeWidth="2" strokeLinejoin="round" />
            </svg>
          </div>
        ))}
      </div>

      {/* Scroll cue: 64px from the right edge, 69px from the bottom. */}
      <a
        href="#work"
        className="absolute bottom-5 right-4 lg:bottom-[69px] hidden items-center gap-2.5 px-3 py-2.5 text-lg leading-[22px] tracking-[-1px] text-fg sm:flex lg:right-16"
      >
        Scroll
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M7 10L12 15M12 15L17 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </a>
    </section>
  );
}
