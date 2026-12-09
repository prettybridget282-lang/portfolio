import { PoolLinks } from "@/app/components/pool-links";
import { site } from "@/lib/content";

/*
  Contact (9 Dec, her ask), laid out after ajanwachuku.work's footer, minus
  its noughts-and-crosses game: her text on top, then a full-width band
  between hairlines where her links are pool balls that break and spread
  (pool-links.tsx), with a small hint in its corner, then a © line.
  64px sides, her type, colours that follow light/dark.

  It closes every page, so the nav's Contact link always has somewhere to land.
*/

// Each ball in its network's colour, so it reads before the icon does.
const COLORS: Record<string, string> = {
  Email: "#2849F2", // her Primary/800
  X: "#141414",
  LinkedIn: "#0A66C2",
  Behance: "#1769FF",
  WhatsApp: "#25D366",
  Medium: "#000000",
};

export function SiteFooter() {
  const links = [
    { label: "Email", href: `mailto:${site.email}` },
    ...site.socials,
  ].map((l) => ({ ...l, color: COLORS[l.label] ?? "#59595a" }));

  return (
    <footer id="contact" className="scroll-mt-24 bg-work font-dm">
      <div className="px-4 pb-10 pt-16 lg:px-16">
        <h2 className="text-[30px] font-medium leading-9 tracking-[-0.9px] text-fg">
          Have a project in mind?
        </h2>
        <p className="mt-4 max-w-[520px] text-base leading-[26px] text-subtle">
          A role to discuss, or just want to say hi? I&rsquo;m always open to meaningful
          conversations and new opportunities.
        </p>
      </div>

      <div className="border-y border-header-rule">
        <PoolLinks links={links} hint="Give the balls a nudge." />
      </div>

      {/* Tall bottom padding: her fixed clock/sound dock sits in the bottom-left corner, so the
          last of the page stays clear of it. */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 pb-28 pt-5 text-sm leading-5 text-work-label lg:px-16">
        <p>© 2026 made by Bree with 💙 and tokens :)</p>
      </div>
    </footer>
  );
}
