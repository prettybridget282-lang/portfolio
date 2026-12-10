"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Testimonial } from "@/lib/content";

/*
  "What people say" (9 Dec), after her "reviews section inspo.mp4": one
  person at a time on a stage — round photo with their name underneath
  (underlined, a link to their profile), then a slightly tilted card with
  their comment. Her colours instead of the reference's red: a neutral
  stage, and the card in her text colour (dark in light mode, light in dark
  mode).

  Changing person TURNS THE CARD OVER like a flash card (9 Dec, her ask):
  the next comment is printed on the card's back, so it is there the moment
  the card turns. The photo and name swap as the card passes edge-on.

  It moves on by itself every 5 seconds while on screen, and hovering
  doesn't stop it. It stops for good only once someone uses the three dots
  under the stage. Reduced motion: no turning, and it doesn't move on by
  itself.
*/

const FLIP_MS = 700;

function Comment({ quote }: { quote: string }) {
  return (
    <>
      {/* "Working with Bridget" caption removed (9 Dec, her call: redundant). */}
      <blockquote className="text-lg font-medium leading-7 tracking-[-0.3px] sm:text-xl sm:leading-[30px]">
        {quote}
      </blockquote>
    </>
  );
}

const FACE = "col-start-1 row-start-1 rounded-2xl bg-fg p-6 text-work shadow-[0_12px_32px_rgba(16,16,17,0.18)] [backface-visibility:hidden] sm:p-8";

export function WhatPeopleSay({ people }: { people: Testimonial[] }) {
  const [index, setIndex] = useState(0); // whose comment is on the card's front
  const [next, setNext] = useState<number | null>(null); // whose is on the back, while turning
  const [face, setFace] = useState(0); // whose photo and name show
  const [visible, setVisible] = useState(false);
  const [stopped, setStopped] = useState(false);
  const root = useRef<HTMLElement>(null);
  const timers = useRef<number[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.4 });
    io.observe(root.current!);
    const t = timers.current;
    return () => {
      io.disconnect();
      t.forEach(clearTimeout);
    };
  }, []);

  const still = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function go(to: number) {
    if (to === index || next !== null) return;
    if (still()) {
      setIndex(to);
      setFace(to);
      return;
    }
    setNext(to);
    // Photo and name swap when the card is edge-on, halfway through the turn.
    timers.current.push(window.setTimeout(() => setFace(to), FLIP_MS / 2));
    // Once turned, the back becomes the new front (snapped back without animation).
    timers.current.push(
      window.setTimeout(() => {
        setIndex(to);
        setNext(null);
      }, FLIP_MS),
    );
  }

  // Next person every 5 seconds (9 Dec, her ask: faster than the old 7–11s).
  useEffect(() => {
    if (!visible || stopped || still() || next !== null) return;
    const t = window.setTimeout(() => go((index + 1) % people.length), 5000);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index, visible, stopped, next]);

  const p = people[face];
  const turning = next !== null;
  const current = next ?? index;

  return (
    <section ref={root} id="people" className="scroll-mt-4 pb-[120px]">
      <h2 className="text-[30px] font-medium leading-9 tracking-[-0.9px] text-fg">What people say</h2>

      <div
        className="mt-6 grid min-h-[620px] place-items-center overflow-hidden rounded-[22px] bg-pool px-4 py-14 sm:min-h-[560px]"
        aria-live="polite"
      >
        <div className="flex w-full flex-col items-center gap-6">
          {/* Photo, and under it their name: underlined, linking to their profile (9 Dec, her ask). */}
          <div key={face} className="wp-pop flex flex-col items-center gap-3">
            <Image
              src={p.photo}
              alt={p.name}
              width={96}
              height={96}
              className="size-24 rounded-full object-cover ring-4 ring-pool"
            />
            <a
              href={p.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-base font-medium leading-[22px] tracking-[-0.5px] text-fg underline decoration-1 underline-offset-4 transition-colors hover:text-primary"
            >
              {p.name}
            </a>
          </div>

          {/* The comment on a tilted card that turns over to the next one. */}
          <div className="wp-swing w-full max-w-[580px] [perspective:1600px]">
            <figure
              className="grid [transform-style:preserve-3d]"
              style={{
                transform: turning ? "rotateY(180deg)" : "none",
                transition: turning ? `transform ${FLIP_MS}ms cubic-bezier(0.45, 0.05, 0.2, 1)` : "none",
              }}
            >
              {/* Every comment, invisible, so the card keeps one height for all of them. */}
              {people.map((q) => (
                <div key={q.name} aria-hidden="true" className={`${FACE} invisible`}>
                  <Comment quote={q.quote} />
                </div>
              ))}
              <div className={FACE}>
                <Comment quote={people[index].quote} />
              </div>
              <div className={`${FACE} [transform:rotateY(180deg)]`} aria-hidden={!turning}>
                <Comment quote={people[current].quote} />
              </div>
            </figure>
          </div>
        </div>
      </div>

      {/* Three dots: jump to anyone (9 Dec, her ask, instead of their photos). Each button is only as wide
          as its dot (24px tall for tapping), so the 6px gap is the real space between dots: she asked twice
          for it tighter, and the old 24px-square buttons were adding 16px of invisible width. */}
      <div className="mt-5 flex justify-center gap-1.5" role="tablist" aria-label="People">
        {people.map((q, i) => (
          <button
            key={q.name}
            type="button"
            role="tab"
            aria-selected={i === current}
            aria-label={`Show what ${q.name} said`}
            onClick={() => {
              setStopped(true);
              go(i);
            }}
            className="flex h-6 items-center"
          >
            <span
              className={`block h-2 rounded-full bg-fg transition-all duration-300 ${i === current ? "w-6 opacity-100" : "w-2 opacity-25 hover:opacity-50"}`}
            />
          </button>
        ))}
      </div>
    </section>
  );
}
