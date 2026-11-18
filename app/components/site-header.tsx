"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { SiteNav } from "@/app/components/site-nav";
import { ThemeToggle } from "@/app/components/theme-toggle";

type NavItem = { label: string; href: string };

/**
 * Her top header (Figma: light 172:1174, dark 172:1183). 76px tall: 24px
 * above, 12px below, 64px at each side. Logo left, nav centred between logo
 * and switch, switch right.
 *
 * Phones keep 16px gutters and swap the nav row for a Menu, since five
 * 18px items don't fit across a phone.
 *
 * A case study page hides it: there the only way out is "Back to work".
 */
export function SiteHeader({ nav }: { nav: NavItem[] }) {
  const pathname = usePathname();
  if (pathname.startsWith("/work/")) return null;

  return (
    <header className="bg-surface-header font-dm">
      <div className="flex h-[76px] items-center justify-between gap-2.5 px-4 pb-3 pt-6 lg:px-16">
        {/* "Bree" and the full stop at 40px, the heart at 12px, all on a
            32px line: her logo component (logo=light / logo=dark). */}
        <Link href="/" className="font-logo text-[40px] leading-8 text-fg" aria-label="Bree, home">
          Bree <span className="text-xs">💙</span>.
        </Link>

        <SiteNav items={nav} />

        <div className="flex items-center gap-1 sm:contents">
          <ThemeToggle />

          <details className="relative sm:hidden">
            <summary className="cursor-pointer list-none px-2 py-2.5 text-lg leading-[22px] tracking-[-1px] text-fg">
              Menu
            </summary>
            <div className="absolute right-0 z-50 mt-3 flex w-44 flex-col gap-4 rounded-2xl bg-surface-header p-4 shadow-lg ring-1 ring-fg/10">
              {nav.map((item) => {
                const away = item.href.startsWith("http") || item.href.endsWith(".pdf");
                return (
                  <a
                    key={item.href}
                    // Section links go via the home page, so they also work
                    // from /about. #contact is the footer, on every page.
                    href={
                      item.href.startsWith("#") && item.href !== "#contact" ? `/${item.href}` : item.href
                    }
                    target={away ? "_blank" : undefined}
                    rel={away ? "noreferrer" : undefined}
                    className="text-lg leading-[22px] tracking-[-1px] text-fg-muted"
                  >
                    {item.label}
                  </a>
                );
              })}
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}
