import type React from "react";
import Image from "next/image";
import { HeroMotion } from "@/app/components/hero-motion";
import { HeroPhone } from "@/app/components/hero-phone";
import { heroEyebrow, heroName, heroStatement } from "@/lib/content";

/*
  Her hero, from "Hero / light — clarity" (691:2740) and "Hero / dark — clarity"
  (691:3697) on the Design page, 2 Dec, moving like the hero on onlines.com.ar
  (her pick, 2 Dec: the entrance with wandering tags, plus floating, parallax
  and the typing code; no scroll lock, no dragging the name).

  The grid is drawn in CSS across the whole hero (her 2 Dec ask: spread like
  the onlines grid). Every piece around her name is its own image, exported
  from her frames at 2x with real transparency, so each can move on its own:
    - four panels: wireframe, notes window, code window, Move Naija phone,
    - four app tiles: VS Code, Figma, Notion, Claude,
    - six cursor tags.
  hero-motion.tsx runs the movement. The code window's code is real text, so
  it can type itself out.

  Her hero is 1440 x 733 below the 68px header. As before, it fills the screen
  (never shorter than 733px) and everything is placed from its middle, so on a
  frame-sized screen it is her frame exactly. Below 1180px wide the pieces
  would crowd the name, so they're left out there.
*/
const W = 1440;
const MIDDLE = 366.5; // half of 733
const TEXT_TOP = 224; // her "Positioning — design and build"

type Kind = "panel" | "app" | "tag";
// x, y, w, h: where each image sits in her 1440 x 733 hero (from the Figma
// bounds). `dark` holds the two tags she placed differently in dark mode.
const PIECES: { file: string; kind: Kind; x: number; y: number; w: number; h: number; dark?: { x: number; y: number }; parallax?: number; fit?: boolean }[] = [
  { file: "wireframe", kind: "panel", x: -61.57, y: 69.5, w: 274, h: 216.5, parallax: 0.08 },
  { file: "notes-window", kind: "panel", x: 269.56, y: 604.5, w: 226, h: 177, parallax: 0.12 },
  { file: "code-window", kind: "panel", x: 1060, y: 585.01, w: 265, h: 211, parallax: 0.1 },
  // Move Naija phone (7 Dec, her ask): a complete phone with the live home
  // screen (hero-phone.tsx), tilted like hers. Her picture was cut down the
  // right side, so it moved in from x 1353.5 to sit whole inside the frame;
  // `fit` keeps it whole on narrower screens too (never past the right edge).
  // It stays still (7 Dec, her ask): no float, no scroll drift.
  { file: "move-naija", kind: "panel", x: 1258, y: 232, w: 156.67, h: 310, parallax: 0.16, fit: true },
  { file: "vscode", kind: "app", x: 336.5, y: 82.03, w: 74, h: 72.5, parallax: 0.05 },
  { file: "figma", kind: "app", x: 1036, y: 78, w: 66, h: 66, parallax: 0.06 },
  { file: "notion", kind: "app", x: 139, y: 457, w: 66, h: 66, parallax: 0.07 },
  { file: "claude", kind: "app", x: 777, y: 631.5, w: 75.5, h: 75.5, parallax: 0.09 },
  { file: "tag-human-first-designer", kind: "tag", x: 202, y: 168, w: 160, h: 48.5, dark: { x: 220, y: 166 } },
  { file: "tag-design-dev-collaboration", kind: "tag", x: 695, y: 153, w: 176.5, h: 48.5, dark: { x: 709, y: 137 } },
  { file: "tag-ai-assisted-designer", kind: "tag", x: 1009, y: 224, w: 156, h: 46.5 },
  { file: "tag-ui-designer", kind: "tag", x: 171, y: 357, w: 103, h: 43 },
  { file: "tag-ux-researcher", kind: "tag", x: 1119, y: 537, w: 119, h: 44 },
  { file: "tag-ai-assisted-builder", kind: "tag", x: 529, y: 630, w: 147, h: 43.5 },
];

// Her code window's code, typed out by hero-motion.tsx. The window is rotated
// 7 degrees in her frame; its top-left corner sits 1px left of and 29px below
// the image's top-left, and the text starts 17.2 / 44.6px into the window.
export const HERO_CODE = 'const experience = {\n  strategy: "Human-first",\n  design: "Thoughtful",\n  build: "AI-assisted"\n};';

// Phone (below 640px), from "Hero / light — phone (390) v2" 1009:438 and
// "Hero / dark — phone (390) v2" 1009:1405 on Approved screens (11 Dec, her
// design round): her name block on top, and the pieces STACKED into one
// layered pile under it (the layering she liked on ajanwachuku.work's phone
// site). x, y are each piece's top-left in her 390 x 776 hero (below the 68px
// header). One size for everything (11 Dec, her ask: shrink them to a phone):
// windows, phone and tiles at half their desktop size; the cursor tags stay
// at three quarters so they're still readable. The pile stays above the dock.
// Left out on phone: the AI-assisted builder and UX researcher tags and the
// chat bubble. Order = back to front.
const PW = 390;
const PHONE: { file: string; x: number; y: number; s: number }[] = [
  { file: "notes-window", x: 37, y: 420, s: 0.503 },
  { file: "code-window", x: 222, y: 413, s: 0.503 },
  { file: "wireframe", x: 24, y: 516, s: 0.501 },
  { file: "move-naija", x: 156, y: 412, s: 0.498 },
  { file: "figma", x: 244, y: 404, s: 0.5 },
  { file: "vscode", x: 84, y: 483, s: 0.528 },
  { file: "notion", x: 276, y: 540, s: 0.5 },
  { file: "claude", x: 118, y: 590, s: 0.464 },
  { file: "tag-ui-designer", x: 22, y: 398, s: 0.763 },
  { file: "tag-human-first-designer", x: 10, y: 570, s: 0.751 },
  { file: "tag-design-dev-collaboration", x: 226, y: 500, s: 0.749 },
  { file: "tag-ai-assisted-designer", x: 214, y: 600, s: 0.772 },
];
const placePhone = (x: number, y: number, w: number, h: number): React.CSSProperties => ({
  left: `calc(50% + ${x - PW / 2}px)`,
  top: y,
  width: w,
  height: h,
});

// What a panel or tile shows, at its desktop size.
function PieceBody({ file, theme }: { file: string; theme: "light" | "dark" }) {
  return (
    <>
      {file === "move-naija" ? (
        <div className="absolute inset-0 rotate-[4deg]"><HeroPhone /></div>
      ) : (
        <Image src={`/hero/${file}-${theme}.webp`} alt="" fill unoptimized priority />
      )}
      {file === "code-window" && (
        <div className="absolute left-[-1px] top-[29px] origin-top-left -rotate-7">
          <pre
            data-hp-code
            className="absolute left-[17.2px] top-[44.6px] m-0 font-code text-[9.2px] font-bold leading-[11.04px] tracking-[-0.092px] whitespace-pre text-code"
          >
            {HERO_CODE}
          </pre>
        </div>
      )}
    </>
  );
}

const place = (x: number, y: number, w: number, h: number, fit = false): React.CSSProperties => ({
  left: fit ? `min(calc(50% + ${x - W / 2}px), calc(100% - ${w + 24}px))` : `calc(50% + ${x - W / 2}px)`,
  top: `calc(50% + ${y - MIDDLE}px)`,
  width: w,
  height: h,
});

export function Hero() {
  return (
    <section
      id="top"
      className="relative h-[776px] overflow-hidden bg-surface px-4 pt-16 font-dm sm:h-auto sm:pb-28 sm:pt-24 wide:h-[max(733px,calc(100svh-68px))] wide:p-0"
      style={
        {
          "--text-top": `calc(50% + ${TEXT_TOP - MIDDLE}px)`,
          // the hero's colour eases into the work section's (white in light
          // mode; both are #101011 in dark), so there's no seam between them
          backgroundImage: "linear-gradient(to bottom, var(--surface) calc(100% - 220px), var(--work))",
        } as React.CSSProperties
      }
    >
      {/* Grid across the whole hero, as on onlines.com.ar: dotted lines, about
          60px cells, and cells that light up under the mouse (hero-motion.tsx). */}
      <div aria-hidden="true" data-hp-grid className="hp-grid pointer-events-none absolute inset-0" />

      {/* Panels and app tiles, behind the text */}
      {(["light", "dark"] as const).flatMap((theme) => [false, true].map((phone) => (
        // Two layers per theme. The first fades out over the hero's last 220px
        // like the grid (7 Dec, her ask: no visible seam; the notes and code
        // windows were sliced by the hero's edge as they drifted down). The
        // phone sits in its own layer so it is never faded or cut.
        <div
          key={`${theme}-${phone}`}
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 hidden wide:block show-${theme}`}
          style={phone ? undefined : { maskImage: "linear-gradient(to bottom, #000 calc(100% - 220px), transparent)", WebkitMaskImage: "linear-gradient(to bottom, #000 calc(100% - 220px), transparent)" }}
        >
          {PIECES.filter((p) => p.kind !== "tag" && (p.file === "move-naija") === phone).map((p) => (
            <div key={p.file} className="absolute" style={place(p.x, p.y, p.w, p.h, p.fit)} data-hp-float={p.parallax} data-hp-still={phone ? "" : undefined}>
              <div className="hp-in relative size-full" data-kind={p.kind} data-delay={phone ? 540 : undefined}>
                <PieceBody file={p.file} theme={theme} />
              </div>
            </div>
          ))}
        </div>
      )))}

      {/* Phone: her 390 frames. Each piece is the desktop piece, scaled down. */}
      {(["light", "dark"] as const).map((theme) => (
        <div key={`phone-${theme}`} aria-hidden="true" className={`pointer-events-none absolute inset-0 sm:hidden show-${theme}`}>
          {PHONE.filter((q) => !q.file.startsWith("tag-")).map((q) => {
            const p = PIECES.find((d) => d.file === q.file)!;
            const phone = q.file === "move-naija";
            return (
              <div key={q.file} className="absolute" style={placePhone(q.x, q.y, p.w * q.s, p.h * q.s)} data-hp-float={p.parallax} data-hp-still={phone ? "" : undefined}>
                <div className="hp-in relative size-full" data-kind={p.kind} data-delay={phone ? 540 : undefined}>
                  <div className="relative origin-top-left" style={{ width: p.w, height: p.h, transform: `scale(${q.s})` }}>
                    <PieceBody file={p.file} theme={theme} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ))}

      {/* Her chat bubble (639:1175), where her first "Bridget Monday" hero had it:
          top right, beside the Figma tile. 281 x 54, corners 20/20/20/1 (the
          sharp one is the tail), 10/16px padding. Real text; it fades in and
          floats with the panels. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute hidden wide:block"
        style={place(1099, 141, 281, 54)}
        data-hp-float={0.11}
      >
        <div className="hp-in size-full" data-kind="panel" data-delay="700">
          <div className="flex size-full items-center gap-2.5 rounded-[20px_20px_20px_1px] bg-chat px-4 py-2.5 shadow-[0_1px_4px_rgba(0,0,0,0.1)] backdrop-blur-[10px]">
            <div className="relative size-[34px] shrink-0">
              <Image src="/portrait.jpg" alt="" width={33} height={33} unoptimized className="mt-px size-[33px] rounded-full object-cover" />
              <span className="absolute right-0 top-0 size-2.5 rounded-full border border-chat-ring bg-[#43e749]" />
            </div>
            <div className="flex min-w-0 flex-1 flex-col gap-0.5 text-xs leading-4 tracking-[-0.5px]">
              <p className="flex items-center justify-between gap-2">
                <span className="font-semibold text-chat-name">Bree</span>
                <span className="text-chat-time">now</span>
              </p>
              <p className="text-chat-text">Let&apos;s create your new website.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Her name, the two lines and the button. 16px between the lines, 78px down to the button. */}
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
          className="mt-10 inline-flex items-center gap-2 rounded-xl bg-fg px-6 py-[15px] text-base leading-[22px] tracking-[-1px] text-surface sm:mt-12 wide:mt-[78px]"
        >
          View my work
          {/* Her "Iconex/Filled/Down" */}
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
            <path d="M9 3.5V14.5M9 14.5L5 10.5M9 14.5L13 10.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
      </div>

      {/* Cursor tags: above the text, as on onlines, but never in the way of a click */}
      {(["light", "dark"] as const).map((theme) => (
        <div key={theme} aria-hidden="true" className={`pointer-events-none absolute inset-0 hidden wide:block show-${theme}`}>
          {PIECES.filter((p) => p.kind === "tag").map((p, i) => {
            const at = theme === "dark" && p.dark ? p.dark : p;
            return (
              <div key={p.file} className="absolute" style={place(at.x, at.y, p.w, p.h)} data-hp-tag={i}>
                <div className="hp-tag relative size-full">
                  <Image src={`/hero/${p.file}-${theme}.webp`} alt="" fill unoptimized priority />
                </div>
              </div>
            );
          })}
        </div>
      ))}

      {/* Phone tags. They wander less (data-hp-reach), so they stay near their spots. */}
      {(["light", "dark"] as const).map((theme) => (
        <div key={`phone-${theme}`} aria-hidden="true" className={`pointer-events-none absolute inset-0 sm:hidden show-${theme}`}>
          {PHONE.filter((q) => q.file.startsWith("tag-")).map((q) => {
            const p = PIECES.find((d) => d.file === q.file)!;
            const i = PIECES.filter((d) => d.kind === "tag").indexOf(p);
            return (
              <div key={q.file} className="absolute" style={placePhone(q.x, q.y, p.w * q.s, p.h * q.s)} data-hp-tag={i} data-hp-reach="0.15">
                <div className="hp-tag relative size-full">
                  <Image src={`/hero/${p.file}-${theme}.webp`} alt="" fill unoptimized priority />
                </div>
              </div>
            );
          })}
        </div>
      ))}

      <HeroMotion />
    </section>
  );
}
