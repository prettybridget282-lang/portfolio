"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { LagosClock } from "../site-header";
import { SpecNodeView, type CsContext, type SpecNode } from "./spec-node";

/*
  Her case-study page frame (Figma 453:1253 light / 460:213 dark): a header with
  two arrows, the project title and her Lagos clock; a sticky list of sections
  on the left that follows the scroll; the content column from the spec.
*/
export function CaseStudyV2({
  title,
  spec,
  ctx,
  nav,
  bottom = 80,
}: {
  title: string;
  spec: SpecNode;
  ctx: CsContext;
  nav: { id: string; label: string }[];
  /** No longer drawn: every page has "‹ Back" (8 Dec). Kept so callers still type-check. */
  prev?: string;
  next?: string;
  header?: "arrows" | "back";
  /** Space under the last section in her frame (Tapah 80, Medi-Guard 0, Move Naija 0). */
  bottom?: number;
}) {
  const [active, setActive] = useState(nav[0].id);
  useEffect(() => {
    const els = nav.map((s) => document.getElementById(s.id)).filter(Boolean) as HTMLElement[];
    const onScroll = () => {
      const line = innerHeight * 0.3;
      let cur = nav[0].id;
      for (const el of els) if (el.getBoundingClientRect().top <= line) cur = el.id;
      if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) cur = els[els.length - 1].id;
      setActive(cur);
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, [nav]);

  return (
    <div className="cs-page min-h-screen font-dm">
      <header className="cs-head sticky top-0 z-20 flex items-center justify-between px-4 pb-6 pt-8 lg:px-[62.5px] lg:pt-16">
        {/* Every case study: "‹ Back" (her Tapah light frame: DM Sans Medium 16, line 20, -2 tracking,
            #908F92). 8 Dec she unified all pages on it (no more prev/next arrows) and asked for a hover that
            darkens it; the chevron is drawn so it changes colour with the word (.cs-back in globals.css). */}
        <Link href="/#work" className="cs-back flex w-[81px] items-center gap-2 text-base font-medium leading-5 tracking-[-2px]">
          <svg viewBox="0 0 24 24" aria-hidden="true" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M15 6l-6 6 6 6" />
          </svg>
          Back
        </Link>
        <p className="hidden text-base leading-[22px] tracking-[-1px] sm:block" style={{ color: "var(--cs-101011)" }}>
          {title}
        </p>
        <div className="cs-clock flex justify-end sm:w-[79px]">
          <LagosClock />
        </div>
      </header>
      {/* Her body frame carries a 12-column STRETCH grid (64 margins, 24 gutters): the sidebar is
          columns 1-2 plus a gutter, the content columns 3-12, ending 64 from the right at any width. */}
      <div className="px-4 lg:grid lg:grid-cols-[calc(88px+(100%-392px)/6)_1fr] lg:px-0" style={{ paddingBottom: bottom }}>
        <nav aria-label="Sections" className="cs-side sticky top-[112px] hidden h-[calc(100vh-112px)] flex-col gap-2 pl-16 pt-[66px] lg:flex">
          {nav.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="cs-side-link flex h-[27.6px] items-start pl-5 pt-[3.5px] text-base leading-[22px] tracking-[-1px] transition-colors"
              style={{ color: s.id === active ? "var(--cs-101011)" : "var(--cs-nav-off)", fontWeight: s.id === active ? 600 : 400 }}
              aria-current={s.id === active ? "true" : undefined}
            >
              {s.label}
            </a>
          ))}
        </nav>
        <main className="mx-auto w-full min-w-0 max-w-[1089px] pt-10 lg:mx-0 lg:max-w-none lg:pl-6 lg:pr-16">
          <SpecNodeView n={spec} ctx={ctx} />
        </main>
      </div>
    </div>
  );
}
