import type { CsContext, SpecNode, SpecSeg } from "@/app/components/cs/spec-node";
import { CompareTable } from "@/app/components/cs/compare-table";
import type { CaseStudy, CaseStudyBlock } from "@/lib/content";

/*
  NINO and Move Naija V1 (9 Dec, her ask: "match other case study's layout and
  visuals style"). Neither has a Figma case-study frame, so their old
  content.ts write-ups are laid out in the SAME system as her approved Tapah
  proposal (951:2) and WhatsApp (968:418): every size, colour and gap below is
  copied from those extracted frames, not invented —
    title SemiBold 48/50 −4% at 760 · intro Regular 18/28 #59595A at 644 ·
    meta labels Medium 14/20, values Regular 14/20, 200 apart ·
    sections 120 apart, rows "label | text": label Medium 14 (198.67, cols 3–4),
    text 644 (cols 5–10), 24 gap · key line Medium 20/28 −0.2 · body 16/26 ·
    timeline rows: 120 date Medium 14/26 + text, 32 gap, 12 below, #F3F3F5 rule ·
    pictures full width, 8px corners (her "harmonious" 8 Dec build rule).
  Content stays in content.ts; this only arranges it.
*/

type Extra = {
  slug: string; title: string; role: string; hero: string; heroAlt: string;
  /** Her Figma wording, where the page has a frame (Bree's Footwear 516:2), instead of the write-up's. */
  headline?: string; intro?: string;
  /** More meta columns after Year, e.g. the live store and its password. */
  meta?: { name: string; value: string; href?: string }[];
  /** Her rule for Bree's Footwear: "show only the snaps after the overview" (no text, no duration). */
  visualsOnly?: boolean;
  /** Her Figma meta row has no Tools column (Bree's Footwear): Role, Product Year, Live store. */
  hideTools?: boolean;
  /** Lay "columns" image sets out side by side (off for NINO/V1, which she has already seen one per row). */
  grid?: boolean;
  /** Plain names for screens, keyed by image src ("group:<first src>" names a side-by-side set). 9 Dec, her ask:
   *  people who aren't technical won't know the nav bar is the nav bar unless the page says so. */
  captions?: Record<string, { name: string; text?: string }>;
};

const INK = "#101011", MUTED = "#59595a", RULE = "#f3f3f5";
const seg = (c: string, f: string, z: number, col: string, lh: number, ls: number | string = 0): SpecSeg => ({ c, f, z, col, lh, ls });
const T = (id: string, w: number, s: SpecSeg, sh = "X", sv = "H", li?: "U"): SpecNode => ({ t: "T", id, w, h: s.lh as number, sh, sv, al: "L", segs: [s], ...(li ? { li } : {}) });
const B = (id: string, d: "H" | "V", gap: number, k: SpecNode[], more: Partial<SpecNode> = {}): SpecNode => ({ t: "B", id, n: id, w: 1089, h: 0, sh: "F", sv: "H", d, gap, p: [0, 0, 0, 0], pa: "M", ca: "M", bg: null, rad: 0, k, ...more });

const body = (id: string, text: string) => T(id, 644, seg(text, "Regular", 16, MUTED, 26), "F");
const key = (id: string, text: string) => T(id, 644, seg(text, "Medium", 20, INK, 28, -0.2), "F");
const label = (id: string, text: string) => T(id, 198.67, seg(text, "Medium", 14, INK, 32.09), "X", "F");

/** One "label | text" row, the unit every section is built from. */
function row(id: string, name: string, k: SpecNode[]): SpecNode {
  return B(id, "H", 24, [label(`${id}:l`, name), { ...B(`${id}:t`, "V", 16, k), w: 644, sh: "X", clip: 1 }], { clip: 1 });
}

const nice = (t: string) => ({ "Challenge / Problem": "Problem", "Visual Designs": "Visual designs" })[t] ?? t;

export function fromContent(study: CaseStudy, x: Extra) {
  const assets: CsContext["assets"] = { [`${x.slug}:hero`]: { light: x.hero, alt: x.heroAlt } };
  const custom: NonNullable<CsContext["custom"]> = {};
  let n = 0;
  const id = () => `${x.slug}:${++n}`;

  const picture = (src: string, alt: string, w: number, h: number): SpecNode => {
    const i = id();
    assets[i] = { light: src, alt };
    // A hairline frame, so white-backed exports don't melt into the page.
    return B(`${i}:f`, "V", 0, [{ t: "I", id: i, n: "img", w: 1089, h: Math.round((1089 * h) / w), sh: "F", sv: "H", rad: 8 }], { rad: 8, clip: 1, st: RULE, sw: 1 });
  };

  /** Text blocks → the right-hand column of a row. */
  const textOf = (blocks: CaseStudyBlock[]): SpecNode[] =>
    blocks.flatMap((b) => {
      if (b.type === "p") return [b.text.startsWith("“") ? key(id(), b.text) : body(id(), b.text)];
      if (b.type === "list") return [B(id(), "V", 8, b.items.map((it) => T(id(), 644, seg(it, "Regular", 16, MUTED, 26), "F", "H", "U")))];
      if (b.type === "table") {
        const i = id();
        custom[i] = <CompareTable corner={b.corner} columns={b.columns} rows={b.rows} />;
        return [{ t: "I", id: i, n: "table", w: 644, h: 0, sh: "F", sv: "H" } as SpecNode];
      }
      return [];
    });

  /** A section: its opening row, then each sub-heading as its own row; pictures run full width after their row. */
  const section = (sid: string, title: string, blocks: CaseStudyBlock[]): SpecNode => {
    const out: SpecNode[] = [];
    let name = x.visualsOnly ? "" : title;
    let buf: CaseStudyBlock[] = [];
    const flush = () => {
      if (buf.length) out.push(row(id(), name, textOf(buf)));
      else if (name) out.push(label(id(), name));
      buf = [];
      name = "";
    };
    for (const b of blocks) {
      if (b.type === "h3") { flush(); if (!x.visualsOnly) name = b.text; }
      else if (b.type === "images") {
        flush();
        const c = x.grid ? b.columns ?? 1 : 1;
        if (c === 1)
          for (const im of b.images) {
            const cap = x.captions?.[im.src];
            const pic = picture(im.src, im.alt, im.w, im.h);
            // Named screen: the picture, then "name | what it is" in the page's own row style, 16 under it.
            out.push(cap ? B(id(), "V", 16, [pic, row(id(), cap.name, cap.text ? [body(id(), cap.text)] : [])]) : pic);
          }
        else {
          const g = x.captions?.[`group:${b.images[0].src}`];
          if (g) out.push(row(id(), g.name, g.text ? [body(id(), g.text)] : []));
          const w = (1089 - 16 * (c - 1)) / c;
          for (let i = 0; i < b.images.length; i += c)
            out.push(
              B(id(), "H", 16, b.images.slice(i, i + c).map((im) => {
                const cap = x.captions?.[im.src];
                const pic = { ...picture(im.src, im.alt, im.w, im.h), sh: "F", w };
                // Phone screens: just the name under each, Medium 14.
                return cap ? B(id(), "V", 12, [pic, T(id(), w, seg(cap.name, "Medium", 14, INK, 20), "F")], { sh: "F", w }) : pic;
              }), { ca: "M" }),
            );
        }
      }
      else if (!x.visualsOnly) buf.push(b);
    }
    flush();
    // Captioned pages need more air between screens, so each name clearly belongs to the picture above it.
    return B(sid, "V", x.captions ? 64 : 32, out);
  };

  const meta = (name: string, value: string, href?: string) =>
    // A hug column in a row takes its width (the renderer's rule): DM Sans 14 runs ~7.4px a character.
    B(id(), "V", 8, [T(id(), 120, seg(name, "Medium", 14, INK, 20), "H"), ...value.split("\n").map((v, i) => T(id(), 300, { ...seg(v, "Regular", 14, MUTED, 20), ...(href && i === 0 ? { href, dec: "UNDERLINE" } : {}) }, "H"))], { sh: "H", w: Math.ceil(Math.max(name.length, ...value.split("\n").map((l) => l.length)) * 7.4) + 4 });

  const [first, ...overview] = study.overview ?? [study.blurb];
  const intro = x.intro ?? first;
  const k: SpecNode[] = [
    B(`${x.slug}:overview`, "V", 32, [
      B(id(), "V", 20, [T(id(), 760, seg(x.headline ?? study.title, "SemiBold", 48, INK, 50, "-4%")), T(id(), 644, seg(intro, "Regular", 18, MUTED, 28))]),
      B(id(), "H", 200, [meta("Role", x.role), ...(study.tools?.length && !x.hideTools ? [meta("Tools", study.tools.join(", "))] : []), meta("Year", study.year), ...(x.meta ?? []).map((m) => meta(m.name, m.value, m.href))]),
    ]),
    // Hero: her cover, cropped 4:3 like the Tapah film slot, 8px corners.
    { t: "I", id: `${x.slug}:hero`, n: "hero", w: 1089, h: 816.75, sh: "F", sv: "H", rad: 8 },
  ];
  const nav: { id: string; label: string; node: string }[] = [{ id: "overview", label: "Overview", node: `${x.slug}:overview` }];
  const add = (sid: string, title: string, node: SpecNode) => { k.push(node); nav.push({ id: sid, label: title, node: node.id }); };

  if (!x.visualsOnly && (overview.length || study.role)) {
    const blocks: CaseStudyBlock[] = [...overview.map((t) => ({ type: "p" as const, text: t }))];
    if (overview.length) add("about", "About", section(`${x.slug}:about`, "About", blocks));
    if (study.role) add("role", "My role", section(`${x.slug}:role`, "My role", study.role.map((t) => ({ type: "p" as const, text: t }))));
  }
  if (study.duration && !x.visualsOnly) {
    const d = study.duration;
    const rows = d.phases.map((p) =>
      B(id(), "H", 32, [T(id(), 120, seg(p.when, "Medium", 14, INK, 26)), T(id(), 492, seg(p.what, "Regular", 16, MUTED, 26), "F")], { w: 644, p: [0, 0, 12, 0], ca: "B", st: RULE, sw: [0, 0, 1, 0] }),
    );
    const node = B(`${x.slug}:duration`, "V", 32, [row(id(), "Duration", [key(id(), d.total), ...(rows.length ? [B(id(), "V", 12, rows, { w: 644 })] : [])])]);
    add("duration", "Duration", node);
  }
  for (const s of (study.sections ?? []).filter((s) => !x.visualsOnly || s.blocks.some((b) => b.type === "images"))) add(s.id, nice(s.title), section(`${x.slug}:${s.id}`, nice(s.title), s.blocks));

  const spec = B(`${x.slug}:root`, "V", 120, k);
  // Visuals-only pages: her sidebar lists just Overview (Figma 516:2).
  if (x.visualsOnly) nav.splice(1);
  return { title: x.title, header: "back" as const, bottom: 80, spec, nav, assets, video: {} as CsContext["video"], custom };
}
