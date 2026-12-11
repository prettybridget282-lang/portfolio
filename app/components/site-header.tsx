"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { SiteNav } from "@/app/components/site-nav";
import { toggleSound, useSoundOn } from "@/app/components/sound-store";
import { toggleTheme, useIsDark } from "@/app/components/theme-toggle";

type NavItem = { label: string; href: string };

/**
 * Her top header (Figma "top header" in 691:2740 / 691:3697, 2 Dec). 68px tall,
 * 64px in at each side, a 1px line along the bottom. Logo on the left, Work /
 * Me / Contact on the right. Her local time and the theme and sound switches
 * have moved out of it, into the dock in the bottom-left corner.
 *
 * Phones keep 16px gutters and show the nav as icon pills (11 Dec).
 *
 * A case study page hides it: there the only way out is "Back to work".
 */
export function SiteHeader({ nav }: { nav: NavItem[] }) {
  const pathname = usePathname();
  if (pathname.startsWith("/work/")) return null;

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-header-rule bg-surface-header font-dm">
        <div className="flex h-[68px] items-center justify-between gap-2.5 px-4 lg:px-16">
          {/* "Bree" and the full stop at 40px, the heart at 12px, all on a
              32px line: her logo component. */}
          <Link href="/" className="font-logo text-[40px] leading-8 text-fg" aria-label="Bree, home">
            Bree <span className="text-xs">💙</span>.
          </Link>

          <SiteNav items={nav} />

          {/* Phones (11 Dec, her ask, after ajanwachuku.work): the nav stays
              visible as her 40px icon pills from her phone nav component
              (Figma 1009:438 / 1009:1405): Work, Me, Contact, 8px apart. */}
          <nav aria-label="Main" className="flex gap-2 sm:hidden">
            {nav.map((item) => (
              <a
                key={item.href}
                // Section links go via the home page, so they also work
                // from /about. #contact is the footer, on every page.
                href={item.href.startsWith("#") && item.href !== "#contact" ? `/${item.href}` : item.href}
                aria-label={item.label}
                className="grid size-10 place-items-center rounded-xl bg-chip text-nav-icon"
              >
                <NavIcon label={item.label} />
              </a>
            ))}
          </nav>
        </div>
      </header>

      <ScreenDock />
    </>
  );
}

/** Her icon pack (Foundations 13:5076): General / Briefcase, Communication /
 *  Profile, Communication / Email, 24px outline, 2px strokes. */
function NavIcon({ label }: { label: string }) {
  const p = { stroke: "currentColor", strokeWidth: 2, strokeLinejoin: "round" as const };
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      {label === "Work" ? (
        <>
          <path d="M5 16H19V19C19 20.1046 18.1046 21 17 21H7C5.89543 21 5 20.1046 5 19V16Z" {...p} />
          <path d="M4 7H20V14C20 15.1046 19.1046 16 18 16H6C4.89543 16 4 15.1046 4 14V7Z" {...p} />
          <rect x="12" y="12" width="0.01" height="0.01" {...p} strokeWidth={3} />
          <path d="M15 7V5C15 3.89543 14.1046 3 13 3H11C9.89543 3 9 3.89543 9 5V7H15Z" {...p} />
        </>
      ) : label === "Me" ? (
        <>
          <path d="M6 20H18C19.1046 20 20 19.1046 20 18C20 15.7909 18.2091 14 16 14H8C5.79086 14 4 15.7909 4 18C4 19.1046 4.89543 20 6 20Z" {...p} />
          <circle cx="12" cy="7" r="3" stroke="currentColor" strokeWidth={2} />
        </>
      ) : (
        <>
          <path d="M3 5H21V17C21 18.1046 20.1046 19 19 19H5C3.89543 19 3 18.1046 3 17V5Z" {...p} strokeLinecap="round" />
          <path d="M3 5L12 14L21 5" {...p} strokeLinecap="round" />
        </>
      )}
    </svg>
  );
}

/**
 * Her "Screen utilities — bottom-left dock": the time in Nigeria, then the
 * theme and sound switches, in a panel that stays in the bottom-left corner
 * while the page scrolls. 48px from the left, 30px from the bottom; 8px
 * padding, 12px gaps, 16px corners, 1px edge. Each switch is a 44px square
 * with 10px corners and an 18px icon.
 */
function ScreenDock() {
  return (
    <div className="fixed bottom-4 left-4 z-30 flex items-center gap-3 rounded-2xl border border-dock-rule bg-dock p-2 font-dm sm:bottom-[30px] sm:left-12">
      <LagosClock />
      <ThemeSwitch />
      <SoundSwitch />
    </div>
  );
}

// Her time in Nigeria (West Africa Time), e.g. "8:33 PM", ticking over each
// minute. The server renders the same Lagos time, so nothing jumps on load.
const lagosTime = () =>
  new Intl.DateTimeFormat("en-US", { timeZone: "Africa/Lagos", hour: "numeric", minute: "2-digit" }).format(new Date());

export function LagosClock() {
  const [time, setTime] = useState(lagosTime);
  useEffect(() => {
    const tick = () => setTime(lagosTime());
    tick();
    const id = setInterval(tick, 15_000);
    return () => clearInterval(id);
  }, []);

  return (
    <p className="flex shrink-0 items-center gap-2 whitespace-nowrap pl-px text-base leading-[22px] tracking-[-1px] text-subtle">
      <Image src="/flag-ng.png" alt="" width={16} height={16} className="size-4" />
      <span className="sr-only">Bridget&apos;s time in Nigeria: </span>
      <time suppressHydrationWarning>{time}</time>
    </p>
  );
}

const switchButton = "grid size-11 cursor-pointer place-items-center rounded-[10px] bg-chip text-fg";

/** Shows the mode you'd switch TO, as in her frames: a moon in light mode, a sun in dark. */
function ThemeSwitch() {
  const dark = useIsDark();
  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      className={switchButton}
    >
      {/* Her "General / Mode - Dark", drawn at 18px */}
      <svg className="show-light" width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M10.4736 2.11593C10.8366 2.0603 11.2012 2.20794 11.4229 2.50069C11.6443 2.79343 11.6872 3.18414 11.5352 3.51827C11.1917 4.27323 11 5.11277 11 5.99972C11 9.31342 13.6863 11.9997 17 11.9997C18.2747 11.9997 19.454 11.6037 20.4248 10.9274L20.542 10.8571C20.8237 10.7133 21.1601 10.7103 21.4473 10.8552C21.7752 11.0208 21.986 11.3531 21.9961 11.7204C21.9986 11.8132 22 11.9063 22 11.9997C22 17.5226 17.5228 21.9997 12 21.9997C6.47715 21.9997 2 17.5226 2 11.9997C2.00008 6.99544 5.67508 2.8515 10.4736 2.11593Z"
          fill="currentColor"
        />
      </svg>
      {/* Her "General / Mode - Light", 18px */}
      <svg className="show-dark" width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
        <path
          d="M9 14.25C9.41421 14.25 9.75 14.5858 9.75 15V15.75C9.75 16.1642 9.41421 16.5 9 16.5C8.58579 16.5 8.25 16.1642 8.25 15.75V15C8.25 14.5858 8.58579 14.25 9 14.25ZM4.22754 12.7119C4.52045 12.4194 4.99533 12.4192 5.28809 12.7119C5.58098 13.0048 5.58098 13.4805 5.28809 13.7734L4.75781 14.3037C4.46507 14.5964 3.99019 14.5962 3.69727 14.3037C3.40437 14.0108 3.40437 13.5351 3.69727 13.2422L4.22754 12.7119ZM12.7119 12.7119C13.0047 12.4192 13.4795 12.4194 13.7725 12.7119L14.3027 13.2422C14.5956 13.5351 14.5956 14.0108 14.3027 14.3037C14.0098 14.5962 13.5349 14.5964 13.2422 14.3037L12.7119 13.7734C12.419 13.4805 12.419 13.0048 12.7119 12.7119ZM9 5.25C11.0711 5.25 12.75 6.92893 12.75 9C12.75 11.0711 11.0711 12.75 9 12.75C6.92893 12.75 5.25 11.0711 5.25 9C5.25 6.92893 6.92893 5.25 9 5.25ZM3 8.25C3.41421 8.25 3.75 8.58579 3.75 9C3.75 9.41421 3.41421 9.75 3 9.75H2.25C1.83579 9.75 1.5 9.41421 1.5 9C1.5 8.58579 1.83579 8.25 2.25 8.25H3ZM15.75 8.25C16.1642 8.25 16.5 8.58579 16.5 9C16.5 9.41421 16.1642 9.75 15.75 9.75H15C14.5858 9.75 14.25 9.41421 14.25 9C14.25 8.58579 14.5858 8.25 15 8.25H15.75ZM3.69629 3.69629C3.98904 3.40354 4.46391 3.40382 4.75684 3.69629L5.28809 4.22656C5.58097 4.51946 5.58098 4.99519 5.28809 5.28809C4.99519 5.58098 4.51946 5.58097 4.22656 5.28809L3.69629 4.75684C3.40382 4.46391 3.40354 3.98904 3.69629 3.69629ZM13.2432 3.69629C13.5361 3.40382 14.011 3.40354 14.3037 3.69629C14.5965 3.98904 14.5962 4.46391 14.3037 4.75684L13.7734 5.28809C13.4805 5.58097 13.0048 5.58098 12.7119 5.28809C12.419 4.99519 12.419 4.51946 12.7119 4.22656L13.2432 3.69629ZM9 1.5C9.41421 1.5 9.75 1.83579 9.75 2.25V3C9.75 3.41421 9.41421 3.75 9 3.75C8.58579 3.75 8.25 3.41421 8.25 3V2.25C8.25 1.83579 8.58579 1.5 9 1.5Z"
          fill="currentColor"
        />
      </svg>
    </button>
  );
}

/** Speaker on / speaker off. Same setting as the Sound switch on the opening screen. */
function SoundSwitch() {
  const on = useSoundOn();
  return (
    <button type="button" onClick={toggleSound} aria-label="Sound" aria-pressed={on} className={switchButton}>
      {on ? (
        // Her "Media / Volume Up", 18px
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
          <path
            d="M7.82031 3.78979C8.62943 3.21657 9.78491 3.57623 10.084 4.52905L10.1328 4.72729L10.2178 5.24976C10.4037 6.47295 10.5 7.72547 10.5 8.99976C10.5 10.4561 10.3744 11.8839 10.1328 13.2722C9.94147 14.3716 8.68344 14.8213 7.82031 14.2097L5.95605 12.8875C5.82939 12.7978 5.67767 12.7498 5.52246 12.7498H3.75C2.50736 12.7498 1.5 11.7424 1.5 10.4998V7.49976C1.50014 6.25723 2.50745 5.24976 3.75 5.24976H5.52246C5.67772 5.24972 5.82937 5.20181 5.95605 5.11206L7.82031 3.78979ZM15.5273 5.25366C15.9394 5.21275 16.3065 5.51357 16.3477 5.92554C16.4481 6.93676 16.5 7.96256 16.5 8.99976C16.5 10.037 16.4481 11.0627 16.3477 12.074C16.3067 12.4861 15.9395 12.7868 15.5273 12.7458C15.1154 12.7047 14.8146 12.3376 14.8555 11.9255C14.951 10.9635 15 9.98734 15 8.99976C15 8.01218 14.951 7.03598 14.8555 6.07397C14.8147 5.66204 15.1155 5.29478 15.5273 5.25366ZM12.5957 6.00269C13.0084 5.9687 13.3701 6.2756 13.4043 6.68823C13.4672 7.4505 13.5 8.22158 13.5 8.99976C13.5 9.77794 13.4672 10.549 13.4043 11.3113C13.3702 11.7241 13.0085 12.0308 12.5957 11.9968C12.1831 11.9626 11.8762 11.6009 11.9102 11.1882C11.9697 10.4669 12 9.73677 12 8.99976C12 8.26275 11.9697 7.53261 11.9102 6.81128C11.8763 6.39872 12.1832 6.03687 12.5957 6.00269Z"
            fill="currentColor"
          />
        </svg>
      ) : (
        // Her "Media / Volume Off", drawn at 18px
        <svg width="18" height="18" viewBox="68 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M78.4268 5.05385C79.5418 4.26344 81.1513 4.80151 81.4824 6.16909L81.5098 6.30385L81.623 7.00014C81.871 8.63115 82 10.301 82 12.0001C82 13.9419 81.8319 15.8454 81.5098 17.6964C81.2545 19.1622 79.5775 19.7621 78.4268 18.9464L75.9414 17.1847C75.7724 17.0649 75.5704 17.0002 75.3633 17.0001H73C71.3432 17.0001 70.0001 15.6569 70 14.0001V10.0001C70 8.34329 71.3431 7.00014 73 7.00014H75.3633C75.5703 7.00009 75.7725 6.9353 75.9414 6.81557L78.4268 5.05385ZM88.293 9.29311C88.6835 8.90259 89.3165 8.9026 89.707 9.29311C90.0976 9.68364 90.0976 10.3166 89.707 10.7072L88.4141 12.0001L89.707 13.2931C90.0976 13.6836 90.0976 14.3167 89.707 14.7072C89.3165 15.0975 88.6834 15.0976 88.293 14.7072L87 13.4142L85.707 14.7072C85.3165 15.0975 84.6834 15.0976 84.293 14.7072C83.9025 14.3167 83.9027 13.6836 84.293 13.2931L85.5859 12.0001L84.293 10.7072C83.9025 10.3167 83.9027 9.68365 84.293 9.29311C84.6835 8.90259 85.3165 8.9026 85.707 9.29311L87 10.5861L88.293 9.29311Z"
            fill="currentColor"
          />
        </svg>
      )}
    </button>
  );
}
