import { heroHeadline, heroTags } from "@/lib/content";

/*
  Her hero, from the home page frame on Approved screens ("hero section/
  refined" 585:1265 in 585:1309, 20 Nov): one headline in DM Sans Bold
  96/96, -6px, four cursor tags around it, and Scroll in the corner.

  Her earlier call stands: the hero fills the screen (below the 68px header)
  rather than being a fixed height, so Scroll stays in view. It is never
  shorter than her frame's 733px, and on a screen where it is exactly 733px
  tall it is her frame exactly. Every position is measured from the hero's
  middle (366.5px down her frame), so the layout holds at any screen height.
*/
// The centre of her headline box in the Figma frame: x 251, width 927, so
// 714.5, not the frame's 720. The page centres the headline exactly and
// measures the tags from the box's centre, so each tag keeps its place
// next to the words.
const CENTRE = 714.5;
// Half her hero's height: the line everything is measured from, up and down.
const MIDDLE = 366.5;

const radius = { tl: "0 20px 20px 20px", tr: "20px 0 20px 20px", br: "20px 20px 0 20px", bl: "20px 20px 20px 0" };

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-surface px-4 pb-24 pt-16 font-dm lg:h-[max(733px,calc(100svh-68px))] lg:px-0 lg:pb-0 lg:pt-[calc(max(733px,100svh_-_68px)/2_-_136.5px)]"
    >
      {/* Her headline box is 927px wide, which breaks the line after "love". */}
      <h1 className="relative z-10 mx-auto max-w-[927px] text-center text-[44px] font-bold leading-[48px] tracking-[-2px] text-fg sm:text-[64px] sm:leading-[72px] sm:tracking-[-4px] lg:text-[96px] lg:leading-[96px] lg:tracking-[-6px]">
        {heroHeadline}
      </h1>

      {/* Cursor tags: decoration, so hidden from screen readers. Shown only
          where the screen is wide enough to hold her layout without them
          running off the edge. */}
      <div aria-hidden="true" className="hidden min-[1180px]:block">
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

      {/* Scroll cue: 64px from the right edge, 18px from the bottom. */}
      <a
        href="#work"
        className="absolute bottom-5 right-4 hidden items-center gap-2.5 px-3 py-2.5 text-lg leading-[22px] tracking-[-1px] text-fg sm:flex lg:bottom-[18px] lg:right-16"
      >
        Scroll
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M7 10L12 15M12 15L17 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </a>
    </section>
  );
}
