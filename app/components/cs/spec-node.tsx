import type React from "react";
import { CsVideo } from "./cs-video";

/*
  Renders a case-study column straight from her Figma layers (8 Dec). The spec
  is extracted from the frame by a use_figma script (lib/case-studies/*.json):
    B = an auto-layout frame (direction, gap, padding, alignment, fill, stroke,
        corners, and how it sizes: F = fill, H = hug, X = fixed),
    T = a text layer, with its styled runs (weight, size, line height,
        letter spacing, colour),
    I = an image (her collages, photos and icons, exported at 2x),
    V = a video slot.
  Nothing is retyped by hand: change the Figma, re-extract, and the page
  follows. Colours become var(--cs-<hex>), so each one has a light and a dark
  value (globals.css, paired from her light and dark frames).
*/
export type SpecSeg = { c: string; f: string; fam?: string; z: number; col: string | null; lh: number | string; ls: number | string; dec?: string; href?: string };
export type SpecNode = {
  t: "B" | "T" | "I" | "V";
  id: string;
  n?: string;
  w: number;
  h: number;
  sh?: string;
  sv?: string;
  d?: "H" | "V";
  gap?: number;
  p?: number[];
  pa?: string;
  ca?: string;
  bg?: string | null;
  rad?: number | number[];
  st?: string;
  sw?: number | number[];
  op?: number;
  wrap?: number;
  cgap?: number;
  al?: string;
  segs?: SpecSeg[];
  alt?: string;
  li?: "U" | "O" | number; // a Figma list: bullet, or its number
  k?: SpecNode[];
  fx?: (number | string)[][]; // drop shadows: x, y, blur, spread, colour
  grad?: { ang: number; stops: [number, string][] }; // a linear gradient fill
  clip?: number; // clips its content
};
export type CsAsset = { light: string; dark?: string; alt?: string };
export type CsContext = {
  assets: Record<string, CsAsset>;
  video?: Record<string, { webm?: string; mp4: string; poster: string; label: string; sound?: boolean; aspect?: string; radius?: number; fit?: "cover" | "contain"; bg?: string }>;
  sections: Record<string, string>; // node id -> anchor id
  links?: Record<string, string>; // node id -> where that frame links (e.g. her Visit button)
  custom?: Record<string, React.ReactNode>; // node id -> drawn in code (a free-placed frame, e.g. her sticky notes)
};

const col = (hex: string | null | undefined) => (hex ? `var(--cs-${hex.slice(1)}, ${hex})` : undefined);
const px = (v: number | string) => (typeof v === "number" ? `${v}px` : v === "auto" ? "normal" : v);
// Figma rounds a percent or "auto" line height to whole pixels (Inter 17.33 at 170% sets 29, not 29.46).
const AUTO_LH: Record<string, number> = { Inter: 1.21, Raleway: 1.174 };
const lineH = (s: { lh: number | string; z: number; fam?: string }) =>
  typeof s.lh === "number" ? `${s.lh}px` : s.lh === "auto" ? (s.fam && AUTO_LH[s.fam] ? `${Math.round(s.z * AUTO_LH[s.fam])}px` : "normal") : s.lh.endsWith("%") ? `${Math.round((s.z * parseFloat(s.lh)) / 100)}px` : s.lh;
// Backgrounds get their own dark value where her dark frame differs (white cards go grey, white text stays white).
const bgCol = (hex: string | null | undefined) => (hex ? `var(--csb-${hex.slice(1)}, var(--cs-${hex.slice(1)}, ${hex}))` : undefined);
const FAMILY: Record<string, string> = { Inter: "var(--font-inter)", Raleway: "var(--font-raleway)" };
const JUSTIFY: Record<string, string> = { M: "flex-start", C: "center", X: "flex-end", S: "space-between" };
const ALIGN: Record<string, string> = { M: "flex-start", C: "center", X: "flex-end", B: "baseline" };
const WEIGHT: Record<string, number> = { Regular: 400, Italic: 400, Medium: 500, SemiBold: 600, Bold: 700, "9pt Regular": 400, "Semi Bold": 600 };

// Her drop shadows and gradients, as CSS.
const shadow = (n: SpecNode) => n.fx?.map(([x, y, b, sp, c]) => `${x}px ${y}px ${b}px ${sp}px ${c}`).join(", ");
const gradient = (n: SpecNode) => n.grad && `linear-gradient(${n.grad.ang}deg, ${n.grad.stops.map(([p, c]) => `${c} ${p * 100}%`).join(", ")})`;
const hasImage = (n: SpecNode): boolean => n.t === "I" || !!n.k?.some(hasImage);

/** How a child sizes itself inside its auto-layout parent. */
function sizing(n: SpecNode, parent: "H" | "V", pw = Infinity): React.CSSProperties {
  const s: React.CSSProperties = { minWidth: 0 };
  // Fill children share a row in proportion to their Figma widths (e.g. a 160 date column beside 897 of text).
  if (n.sh === "F") Object.assign(s, parent === "H" ? { flex: `${n.w} 1 0px` } : { alignSelf: "stretch" });
  // A fixed layer wider than its frame overflows it, as in her file (two 1088 images in a 1080 frame).
  // A fixed frame as wide as its parent is a full-width frame: it stretches with her grid, so it ends at the clock.
  else if (n.sh === "X" && n.w <= pw + 0.5 && n.w >= pw * 0.98) Object.assign(s, parent === "H" ? { flex: "1 1 0px" } : { alignSelf: "stretch" });
  else if (n.sh === "X") Object.assign(s, { width: n.w, maxWidth: n.w > pw + 0.5 ? `calc(100% + ${n.w - pw}px)` : "100%", flexShrink: parent === "H" ? 0 : undefined });
  // A hug column holding a picture has no size of its own in a browser; give it its Figma width.
  // A hug column in a row takes its Figma width, so the next column starts where she put it
  // (Chrome sets text a hair narrower than Figma). Phones override this in globals.css.
  else if (n.t === "B" && parent === "H") Object.assign(s, { flex: `0 1 ${n.w}px` });
  // A hug frame that is as wide as its parent in her file stretches with it too.
  else if (n.t === "B" && n.w >= pw * 0.98) Object.assign(s, { alignSelf: "stretch" });
  else Object.assign(s, { maxWidth: "100%" });
  if (n.sv === "F" && n.t === "B") Object.assign(s, parent === "V" ? { flex: "1 1 0" } : { alignSelf: "stretch" });
  // A fixed-width text set to fill the row height (her section labels) takes the row's height and never sets it.
  if (n.t === "T" && n.sv === "F" && n.sh === "X" && parent === "H") Object.assign(s, { alignSelf: "stretch", contain: "size" });
  // A fixed height in her frame stays that height (FIXED and FILL were both "F" in the first extraction).
  if (n.sv === "X" && n.t !== "I") Object.assign(s, { height: `var(--cs-fixed-h, ${n.h}px)` }, parent === "V" ? { flexShrink: 0 } : {});
  return s;
}

function Text({ n, parent, pw }: { n: SpecNode; parent: "H" | "V"; pw?: number }) {
  const first = n.segs![0];
  const style: React.CSSProperties = {
    ...sizing(n, parent, pw),
    // The paragraph takes its text's font, so a DM Sans line box doesn't stretch an Inter line.
    fontFamily: first.fam ? FAMILY[first.fam] : undefined,
    margin: 0,
    textAlign: n.al === "C" ? "center" : n.al === "R" ? "right" : n.al === "J" ? "justify" : "left",
    fontSize: first.z,
    lineHeight: lineH(first),
    whiteSpace: "pre-wrap",
  };
  return (
    <p data-node={n.id} style={n.li ? { ...style, paddingLeft: "1.4em", textIndent: "-1.4em" } : style}>
      {n.li && <span style={{ display: "inline-block", width: "1.4em", textIndent: 0, color: col(first.col), fontWeight: WEIGHT[first.f] ?? 400 }}>{n.li === "U" ? "•" : n.li === "O" ? "" : n.li + "."}</span>}
      {n.segs!.map((s, i) => {
        const st: React.CSSProperties = {
          fontFamily: s.fam ? FAMILY[s.fam] : undefined,
          fontWeight: WEIGHT[s.f] ?? 400,
          fontStyle: s.f.includes("Italic") ? "italic" : undefined,
          fontSize: s.z,
          lineHeight: lineH(s),
          letterSpacing: px(s.ls),
          color: col(s.col),
          textDecoration: s.dec === "UNDERLINE" ? "underline" : s.dec === "STRIKETHROUGH" ? "line-through" : undefined,
        };
        return s.href && s.href.startsWith("http") ? (
          <a key={i} href={s.href} style={st} target="_blank" rel="noreferrer">
            {s.c}
          </a>
        ) : (
          <span key={i} style={st}>
            {s.c}
          </span>
        );
      })}
    </p>
  );
}

function Picture({ n, parent, ctx, pw }: { n: SpecNode; parent: "H" | "V"; ctx: CsContext; pw?: number }) {
  if (n.n === "spacer") return <div data-node={n.id} aria-hidden style={{ width: n.w, height: n.h, flexShrink: 0 }} />;
  const a = ctx.assets[n.id];
  if (!a) return null;
  const small = n.w <= 64;
  const full = parent === "V" && pw !== undefined && n.w >= pw * 0.98 && n.w <= pw * 1.02;
  const style: React.CSSProperties = small
    ? { width: n.w, height: n.h, flexShrink: 0 }
    : full
      ? // A full-width picture (1088/1089 in her 1089 column) grows with the grid so its edge meets the clock's;
        // one that overhangs its frame in her file (1088 in 1080) keeps the same overhang.
        { minWidth: 0, flexShrink: 0, width: n.w > (pw ?? 0) ? `calc(100% + ${n.w - pw!}px)` : "100%", aspectRatio: `${n.w} / ${n.h}`, height: "auto" }
      : { ...sizing({ ...n, sh: n.sh === "H" ? "X" : n.sh }, parent, pw), width: n.sh === "F" ? undefined : n.w, aspectRatio: `${n.w} / ${n.h}`, height: "auto" };
  if (typeof n.rad === "number" && n.rad) style.borderRadius = n.rad;
  if (n.fx) style.boxShadow = shadow(n);
  const alt = a.alt ?? n.alt ?? "";
  /* eslint-disable @next/next/no-img-element */
  return a.dark ? (
    <>
      <img data-node={n.id} src={a.light} alt={alt} loading="lazy" className="show-light" style={{ ...style, display: undefined }} />
      <img src={a.dark} alt={alt} loading="lazy" className="show-dark" style={{ ...style, display: undefined }} />
    </>
  ) : (
    <img data-node={n.id} src={a.light} alt={alt} loading="lazy" style={style} />
  );
  /* eslint-enable @next/next/no-img-element */
}

export function SpecNodeView({ n, parent = "V", ctx, pw }: { n: SpecNode; parent?: "H" | "V"; ctx: CsContext; pw?: number }) {
  const own = ctx.custom?.[n.id];
  if (own) return <div data-node={n.id} style={{ alignSelf: "stretch", minWidth: 0 }}>{own}</div>;
  if (n.t === "T") return <Text n={n} parent={parent} pw={pw} />;
  if (n.t === "I") return <Picture n={n} parent={parent} ctx={ctx} pw={pw} />;
  if (n.t === "V") {
    const v = ctx.video?.[n.id];
    return (
      <div data-node={n.id} style={{ ...sizing(n, parent, pw), aspectRatio: v?.aspect ?? `${n.w} / ${n.h}`, borderRadius: v?.radius ?? (typeof n.rad === "number" ? n.rad : 16), boxShadow: shadow(n), overflow: "hidden", background: v?.bg ?? "var(--cs-edf0ef, #edf0ef)" }}>
        {v && <CsVideo {...v} />}
      </div>
    );
  }
  const dir = n.d ?? "V";
  const sw = n.sw;
  const thin = !!n.st && typeof sw === "number" && sw % 1 !== 0;
  const style: React.CSSProperties = {
    ...sizing(n, parent, pw),
    display: "flex",
    flexDirection: dir === "H" ? "row" : "column",
    flexWrap: n.wrap ? "wrap" : undefined,
    gap: n.wrap ? `${n.cgap ?? 0}px ${n.gap}px` : n.gap,
    padding: n.p?.map((v) => `${v + (thin ? (sw as number) : 0)}px`).join(" "),
    justifyContent: JUSTIFY[n.pa ?? "M"],
    alignItems: ALIGN[n.ca ?? "M"],
    background: gradient(n) ?? bgCol(n.bg),
    overflow: n.clip ? "hidden" : undefined,
    borderRadius: Array.isArray(n.rad) ? n.rad.map((v) => `${v}px`).join(" ") : n.rad || undefined,
    borderStyle: n.st && !thin ? "solid" : undefined,
    borderColor: thin ? undefined : col(n.st),
    borderWidth: n.st && !thin ? (Array.isArray(sw) ? sw.map((v) => `${v}px`).join(" ") : `${sw}px`) : undefined,
    // A fractional stroke (her 1.08 card borders) is drawn inside the padding, since a browser rounds borders to whole pixels.
    boxShadow: [thin ? `inset 0 0 0 ${sw}px ${col(n.st)}` : "", shadow(n) ?? ""].filter(Boolean).join(", ") || undefined,
    opacity: n.op,
    boxSizing: "border-box",
  };
  if (dir === "H" && n.sv === "H" && n.k?.some((c) => c.t === "B" && c.sv === "F")) style.minHeight = n.h;
  const anchor = ctx.sections[n.id];
  // A tinted panel of screens (her Bookum-style presentation): on a phone the screens shrink to fit in one row.
  const panel = !!n.bg && !!n.k?.length && n.k.every((c) => c.t === "I");
  const href = ctx.links?.[n.id];
  if (href)
    return (
      <a data-node={n.id} href={href} target="_blank" rel="noreferrer" className="cs-link-btn" style={{ ...style, textDecoration: "none" }}>
        {n.k?.map((c) => <SpecNodeView key={c.id + (c.n ?? "")} n={c} parent={dir} ctx={ctx} pw={n.w - (n.p ? n.p[1] + n.p[3] : 0)} />)}
      </a>
    );
  return (
    <div data-node={n.id} id={anchor} className={dir === "H" ? (panel ? "cs-h cs-panel" : (n.k?.filter((c) => c.w >= 240).length ?? 0) >= 2 ? "cs-h cs-row" : "cs-h") : undefined} style={{ ...style, scrollMarginTop: anchor ? 32 : undefined }}>
      {n.k?.map((c) => <SpecNodeView key={c.id + (c.n ?? "")} n={c} parent={dir} ctx={ctx} pw={n.w - (n.p ? n.p[1] + n.p[3] : 0)} />)}
    </div>
  );
}
