"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { showcase } from "@/lib/content";

/*
  "Some of my work", from her home page frame (my work 587:1495 in 585:1309,
  20 Nov).

  Heading row: briefcase + "Some of my work" (DM Sans SemiBold 24/24, -2px)
  on the left, filter pills on the right, 64px in from the top and sides.
  80px below it the first project starts.

  Each project: a row of 1312 x 984 slides, 12px apart, that runs off the
  right edge and scrolls sideways (her frames clip it the same way), then a
  256px caption: title (Bold 64/72, -4px) and tag on the left from x 82; the
  description (24/32, -2px) and Read more in a 644px column from x 733.

  The slides are her Figma slides exported at 2x, borders and rounded top
  corners included, so they look exactly as designed.
*/

type Filter = "all" | "mobile" | "web";

const count = (kind: "mobile" | "web") => showcase.filter((p) => p.kind === kind).length;
const filters: { id: Filter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "mobile", label: `Mobile apps (${count("mobile")})` },
  { id: "web", label: `Web app (${count("web")})` },
];

export function WorkShowcase() {
  const [filter, setFilter] = useState<Filter>("all");
  const shown = showcase.filter((p) => filter === "all" || p.kind === filter);

  return (
    <section id="work" className="bg-surface font-dm">
      <div className="flex flex-wrap items-center justify-between gap-4 px-4 pb-6 pt-16 lg:px-16">
        <h2 className="flex items-center gap-2 text-2xl font-semibold leading-6 tracking-[-2px] text-fg">
          {/* Figma "General / Briefcase" (587:1500) */}
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M13 2C14.6569 2 16 3.34315 16 5V6H20C20.5523 6 21 6.44772 21 7V14C21 14.8874 20.6124 15.6822 20 16.2314V19C20 20.6569 18.6569 22 17 22H7C5.34315 22 4 20.6569 4 19V16.2314C3.3876 15.6822 3 14.8874 3 14V7C3 6.44772 3.44772 6 4 6H8V5C8 3.34315 9.34315 2 11 2H13ZM6 19C6 19.5523 6.44772 20 7 20H17C17.5523 20 18 19.5523 18 19V17H6V19ZM12 10.5C11.1716 10.5 10.5 11.1716 10.5 12V12.0098C10.5 12.8382 11.1716 13.5098 12 13.5098H12.0098C12.8382 13.5098 13.5098 12.8382 13.5098 12.0098V12C13.5098 11.1716 12.8382 10.5 12.0098 10.5H12ZM11 4C10.4477 4 10 4.44772 10 5V6H14V5C14 4.44772 13.5523 4 13 4H11Z"
              fill="currentColor"
            />
          </svg>
          Some of my work
        </h2>

        {/* Her pill track: neutrals/100 with a 0.1px neutrals/200 edge, 4px
            padding, 6px between pills. The chosen pill is Primary/900. */}
        <div
          role="group"
          aria-label="Show projects"
          className="flex gap-1.5 rounded-full bg-chip p-1 shadow-[inset_0_0_0_0.1px_#bdbcc0]"
        >
          {filters.map((f) => {
            const on = f.id === filter;
            return (
              <button
                key={f.id}
                type="button"
                aria-pressed={on}
                onClick={() => setFilter(f.id)}
                className={`cursor-pointer whitespace-nowrap rounded-full py-2.5 text-base leading-[22px] tracking-[-1px] sm:text-lg ${
                  on ? "bg-cta px-4 text-on-primary" : "px-3 text-chip-fg"
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="pt-20">
        {shown.map((project, index) => (
          <article key={project.slug} aria-labelledby={`work-${project.slug}`}>
            <div
              className="no-scrollbar flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-4 px-4 lg:scroll-px-16 lg:px-16"
              tabIndex={project.slides.length > 1 ? 0 : undefined}
              aria-label={project.slides.length > 1 ? `${project.title} images, scroll sideways for more` : undefined}
            >
              {project.slides.map((slide, i) => (
                <div
                  key={slide.src}
                  className="relative aspect-[1312/984] w-[calc(100vw-32px)] shrink-0 snap-start lg:w-[min(1312px,calc(100vw-128px))]"
                >
                  <Image
                    src={slide.src}
                    alt={slide.alt}
                    fill
                    sizes="(min-width: 1024px) min(1312px, calc(100vw - 128px)), calc(100vw - 32px)"
                    className="object-cover"
                    loading={i === 0 ? "eager" : "lazy"}
                  />
                </div>
              ))}
            </div>

            {/* In her frame every caption after the first starts 3px up,
                over the bottom of its slides (y 981 of 984). */}
            <div
              className={`relative grid gap-6 bg-surface px-4 pb-20 pt-6 lg:min-h-[256px] lg:grid-cols-[1fr_644px] lg:gap-0 lg:pb-0 lg:pl-[82px] lg:pr-[63px] ${
                index > 0 ? "lg:mt-[-3px]" : ""
              }`}
            >
              <div className="flex flex-col items-start gap-4">
                <h3
                  id={`work-${project.slug}`}
                  className="text-[40px] font-bold leading-[48px] tracking-[-2px] text-fg lg:text-[64px] lg:leading-[72px] lg:tracking-[-4px]"
                >
                  {project.title}
                </h3>
                <span className="rounded-full bg-chip px-3 py-2.5 text-lg leading-[22px] tracking-[-1px] text-chip-fg">
                  {project.tag}
                </span>
              </div>

              <div className="flex flex-col gap-6">
                {project.description && (
                  <p className="text-lg leading-[26px] tracking-[-1px] text-subtle lg:text-2xl lg:leading-8 lg:tracking-[-2px]">
                    {project.description}
                  </p>
                )}
                <Link
                  href={`/work/${project.slug}`}
                  aria-label={`Read more about ${project.title}`}
                  className={`inline-flex items-center gap-1 rounded-full bg-cta px-4 py-3 text-lg font-medium leading-[22px] tracking-[-1px] text-on-primary ${
                    project.buttonAlign === "end" ? "self-start lg:self-end" : "self-start"
                  }`}
                >
                  Read more
                  {/* Figma "Arrow / Arrow Right 2" */}
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M10 17L15 12M15 12L10 7" stroke="#FBFBFC" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
