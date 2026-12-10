"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { CARDS, MORE, CardMedia, type WorkCard } from "./work-grid";
import { LockedOverlay } from "./coming-soon-card";

/*
  /work, "View all" (9 Dec), laid out like Biba's projects page
  (abdullahihabiba.com/#work): on the left a sticky title and a list of
  categories with counts, the chosen one darker, shifted right, with a bar
  that slides to it; on the right a tight two-column grid of pictures only,
  no titles. Hovering a picture shows a round "View" label that follows the
  pointer. Veryfy keeps its "Coming soon" pill.
  9 Dec, her ask after ajanwachuku.work's featured cards: on hover the
  picture shrinks upward (0.36s, his ease) and one caption line rises into the
  space it leaves, inside the same tile, so the grid never moves. Hers: name
  + a small arrow on the left, one short tag on the right, no date. On
  touch screens (no hover) the caption simply shows. Under "Design challenges"
  (only two projects) there is no caption at all: the covers already say
  what each one is (9 Dec, her call).
  Her two filters are her own split from the old site (Mobile apps / Web).
*/

const FILTERS = [
  { kind: "mobile", label: "Mobile apps" },
  { kind: "web", label: "Web apps" },
  { kind: "challenge", label: "Design challenges" }, // her Figma 965:389 names it "Design Challenges"
] as const;

const ALL: WorkCard[] = [...CARDS, ...MORE];
const ROW = 30; // each filter row's height, for the sliding bar

export function AllWork() {
  const [on, setOn] = useState(0);
  const cursor = useRef<HTMLSpanElement>(null);
  const cards = ALL.filter((c) => c.kind === FILTERS[on].kind);

  // The "View" label follows the pointer while it is over a picture that opens.
  function move(e: React.PointerEvent) {
    const el = cursor.current;
    if (!el || e.pointerType !== "mouse") return;
    const over = (e.target as HTMLElement).closest("[data-cursor]");
    el.style.opacity = over ? "1" : "0";
    el.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%) scale(${over ? 1 : 0.6})`;
  }

  return (
    <section className="bg-work px-4 pb-[120px] pt-16 font-dm lg:px-16">
      <div className="grid gap-8 lg:grid-cols-[300px_1fr] lg:gap-[60px]">
        <aside className="lg:sticky lg:top-16 lg:self-start">
          <h1 className="text-sm font-medium leading-[18px] text-fg">All work</h1>
          <ul className="relative mt-[13px]" aria-label="Filter projects">
            <span
              aria-hidden="true"
              className="absolute left-0 top-[6px] h-[18px] w-0.5 rounded-full bg-primary transition-transform duration-300 ease-out"
              style={{ transform: `translateY(${on * ROW}px)` }}
            />
            {FILTERS.map((f, i) => {
              const n = ALL.filter((c) => c.kind === f.kind).length;
              return (
                <li key={f.kind}>
                  <button
                    type="button"
                    aria-pressed={i === on}
                    onClick={() => setOn(i)}
                    className={`block h-[30px] py-1.5 text-left text-[13px] leading-[18px] transition-all duration-300 ${
                      i === on ? "translate-x-[7px] text-fg" : "text-work-label hover:text-fg"
                    }`}
                  >
                    {f.label} <span className="opacity-70">({n})</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </aside>

        <ul
          key={on}
          className="aw-in grid gap-2.5 sm:grid-cols-2"
          onPointerMove={move}
          onPointerLeave={() => cursor.current && (cursor.current.style.opacity = "0")}
        >
          {cards.map((card) => (
            <li key={card.title}>
              {card.href ? (
                <Link
                  href={card.href}
                  data-cursor
                  aria-label={`${card.title} case study`}
                  className="group block outline-none [@media(hover:hover)]:cursor-none"
                >
                  <Tile card={card} bare={FILTERS[on].kind === "challenge"} />
                </Link>
              ) : (
                <Locked card={card} bare={FILTERS[on].kind === "challenge"} />
              )}
            </li>
          ))}
        </ul>
      </div>

      <span
        ref={cursor}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-50 grid size-16 place-items-center rounded-full bg-fg text-sm font-medium text-work opacity-0 transition-[opacity,transform] duration-150 ease-out"
      >
        View
      </span>
    </section>
  );
}

// The caption's room: a 20px line plus 12px above it.
const SHRINK = "group-hover:h-[calc(100%-32px)] group-focus-visible:h-[calc(100%-32px)] [@media(hover:none)]:h-[calc(100%-32px)]";
const RISE = "group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 [@media(hover:none)]:translate-y-0 [@media(hover:none)]:opacity-100";

/** A /work tile: the picture, and on hover the caption line it makes room for. */
function Tile({ card, locked, shown = false, bare = false }: { card: WorkCard; locked?: boolean; shown?: boolean; bare?: boolean }) {
  return (
    <div className="relative aspect-[644/561]">
      {/* The picture keeps its full size and stays centred; only its frame shortens, so nothing squashes. */}
      <div className={`absolute inset-x-0 top-0 overflow-hidden rounded-lg transition-[height] duration-[360ms] ease-[cubic-bezier(0.2,0,0,1)] h-full ${bare ? "" : SHRINK}`}>
        <div className="absolute inset-x-0 top-1/2 aspect-[644/561] -translate-y-1/2">
          <CardMedia card={card} className="rounded-none" />
        </div>
        {locked && <LockedOverlay shown={shown} className="inset-y-0" />}
      </div>
      {!bare && <div
        className={`absolute inset-x-0 bottom-0 flex h-5 items-center justify-between gap-4 text-sm leading-5 transition-[opacity,transform] delay-[60ms] duration-[260ms] ease-[cubic-bezier(0.2,0,0,1)] translate-y-1 opacity-0 ${RISE}`}
      >
        <span className="flex min-w-0 items-center gap-1 font-medium text-fg">
          <span className="truncate">{card.title}</span>
          {!locked && (
            <svg
              aria-hidden="true"
              viewBox="0 0 12 12"
              className="size-3 shrink-0 -translate-x-1 opacity-0 transition-[opacity,transform] delay-[140ms] duration-300 ease-[cubic-bezier(0.2,0,0,1)] group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100"
            >
              <path d="M3.5 8.5l5-5M4.5 3.5h4v4" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          )}
        </span>
        <span className="shrink-0 text-work-label">{card.tag}</span>
      </div>}
    </div>
  );
}

/** A project with no case study yet (Veryfy): opens nothing; a tap shows the padlock for a moment. */
function Locked({ card, bare }: { card: WorkCard; bare?: boolean }) {
  const [shown, setShown] = useState(false);
  const timer = useRef<number | null>(null);
  return (
    <button
      type="button"
      aria-label={`${card.title}: case study coming soon`}
      onClick={() => {
        setShown(true);
        if (timer.current) clearTimeout(timer.current);
        timer.current = window.setTimeout(() => setShown(false), 1800);
      }}
      className="group block w-full cursor-pointer text-left outline-none"
    >
      <Tile card={card} locked shown={shown} bare={bare} />
    </button>
  );
}
