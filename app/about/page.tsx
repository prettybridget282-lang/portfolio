import Image from "next/image";
import type { Metadata } from "next";
import { about, roles, site, skills } from "@/lib/content";

const FLAG = "🇳🇬";

/** Her up-right icon (Iconex "Up Right", as on the case-study Visit buttons), drawn in currentColor. */
function UpRight() {
  return (
    <svg viewBox="0 0 22 22" aria-hidden="true" className="inline-block size-[18px] shrink-0" fill="none" stroke="currentColor" strokeWidth="1.375" strokeLinecap="round">
      <path d="M11.1338 6.13862L15.4026 6.13862C15.9089 6.13862 16.3193 6.54903 16.3193 7.05529L16.3193 11.3241" />
      <path d="M15.6712 6.78682L6.59668 15.8614" />
    </svg>
  );
}

/** An organisation's name, linked to its site with her up-right icon. */
function OrgLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-0.5 text-fg transition-colors hover:text-primary"
    >
      {children}
      <UpRight />
    </a>
  );
}

/** Turns any organisation name that has a site (see `roles`) into a link to it. */
function withOrgLinks(text: string) {
  // Case-insensitive: her intro writes "AgriSense", the roles list "Agrisense".
  const lower = text.toLowerCase();
  const linked = roles.filter(
    (role) => role.href && lower.includes(role.org.toLowerCase()),
  );
  if (!linked.length) return text;
  const pattern = new RegExp(`(${linked.map((role) => role.org).join("|")})`, "i");
  return text.split(pattern).map((piece, i) => {
    const role = linked.find((r) => r.org.toLowerCase() === piece.toLowerCase());
    return role ? (
      <OrgLink key={i} href={role.href!}>
        {piece}
      </OrgLink>
    ) : (
      piece
    );
  });
}

export const metadata: Metadata = {
  title: `About — ${site.name}`,
  // Search results get the words only, without the flag.
  description: about.intro.replace(` ${FLAG}`, ""),
};

/**
 * The Nigerian flag, drawn rather than typed. Windows has no flag emoji, so
 * 🇳🇬 shows up there as the letters "NG".
 */
function NigeriaFlag() {
  return (
    <svg
      viewBox="0 0 3 2"
      role="img"
      aria-label="Nigerian flag"
      className="mx-0.5 inline-block h-[0.8em] w-auto -translate-y-px rounded-[2px] align-baseline"
    >
      <rect width="3" height="2" fill="#fff" />
      <rect width="1" height="2" fill="#008751" />
      <rect x="2" width="1" height="2" fill="#008751" />
    </svg>
  );
}

/** Fill for each skill sticker, in order. */
const STICKERS = [
  "var(--sticker-1)",
  "var(--sticker-2)",
  "var(--sticker-3)",
  "var(--sticker-4)",
];

/** One "label | text" row on her 12-column grid, as in her approved case-study proposal (951:2). */
function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-4 border-t border-header-rule pt-8 md:grid-cols-12 md:gap-x-6">
      <h2 className="text-sm font-medium leading-5 text-work-label md:col-span-3">{label}</h2>
      <div className="md:col-span-9">{children}</div>
    </div>
  );
}

/**
 * About, on her own system (8 Dec): the Work section's 64px sides and
 * background per mode, DM Sans throughout, her case-study type sizes (title
 * SemiBold 48/50, intro 18/28, body 16/26, labels 14 Medium), neutrals for
 * text and hairlines, her chip style for skills, 8px corners on the portrait.
 */
export default function About() {
  return (
    <main className="w-full flex-1 bg-work px-4 font-dm lg:px-16">
      <section className="pb-[120px] pt-16">
        <div className="grid gap-12 md:grid-cols-12 md:items-center md:gap-x-6">
          <div className="md:col-span-7">
            <p className="text-base leading-[22px] tracking-[-1px] text-work-label">About me</p>
            <h1 className="mt-1.5 max-w-[760px] text-[36px] font-semibold leading-[40px] tracking-[-0.04em] text-fg md:text-5xl md:leading-[50px]">
              {about.headline.before}
              {about.headline.accent}
              {about.headline.after}
            </h1>

            {/* Her colourful skill stickers, back at her ask (8 Dec). */}
            <ul className="mt-8 flex flex-wrap gap-3">
              {skills.map((skill, i) => (
                <li
                  key={skill}
                  className="sticker rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.06em]"
                  style={{ background: STICKERS[i % STICKERS.length] }}
                >
                  {skill}
                </li>
              ))}
            </ul>

            <p className="mt-8 max-w-[644px] text-lg leading-7 text-subtle">
              {about.intro.split(FLAG).map((part, i) => (
                <span key={i}>
                  {i > 0 && <NigeriaFlag />}
                  {withOrgLinks(part)}
                </span>
              ))}
            </p>
          </div>

          {/* The taped polaroid, back at her ask (8 Dec). Its frame is white in both themes, like a print. */}
          <div className="flex justify-center md:col-span-5">
            <figure className="polaroid relative w-full max-w-[350px] bg-white p-3 pb-6">
              <span aria-hidden="true" className="polaroid-tape -left-7 rotate-[-38deg]" />
              <span aria-hidden="true" className="polaroid-tape -right-7 rotate-[38deg]" />
              <Image
                src="/portrait.jpg"
                alt={`${site.name}, ${site.role}`}
                width={1080}
                height={1080}
                priority
                sizes="350px"
                className="aspect-[3/4] w-full object-cover object-center"
              />
              <figcaption className="mt-4 text-center font-mono text-[11px] uppercase tracking-[0.14em] text-[#14161c]">
                {site.name.split(" ").slice(0, 2).join(" ")}
              </figcaption>
            </figure>
          </div>
        </div>

        <div className="mt-24 space-y-16">
          <Row label={about.heading}>
            <div className="space-y-4">
              {about.whatIDo.map((paragraph, i) => (
                <p
                  key={paragraph.slice(0, 24)}
                  className={i === 0 ? "text-xl font-medium leading-7 text-fg" : "text-base leading-[26px] text-subtle"}
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </Row>

          <Row label="Where I’ve worked">
            <ul>
              {roles.map((role, i) => (
                <li
                  key={role.org}
                  className={`flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-4 ${i > 0 ? "border-t border-header-rule" : "pt-0"}`}
                >
                  <span className="text-lg font-bold leading-[22px] tracking-[-1px]">
                    {role.href ? <OrgLink href={role.href}>{role.org}</OrgLink> : <span className="text-fg">{role.org}</span>}
                  </span>
                  <span className="text-base leading-[26px] text-subtle">
                    {role.title} · {role.place}
                  </span>
                </li>
              ))}
            </ul>
          </Row>

          <Row label="Outside of design">
            {/* Last line in full colour: it's the personal one, emojis and all. */}
            <p className="text-base leading-[26px] text-subtle">{about.outside[0]}</p>
            <p className="mt-4 text-base leading-[26px] text-fg">{about.outside[1]}</p>
          </Row>
        </div>
      </section>
    </main>
  );
}
