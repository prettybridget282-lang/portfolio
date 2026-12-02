"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

type NavItem = { label: string; href: string };

/**
 * Her nav component ("nav items", 585:1189): Work, Me, Contact in DM Sans
 * 18/22, -1px, neutrals/700 (neutrals/300 in dark). The current item gets a 1px neutrals/900 line
 * along the bottom of its 22px box (her variants work / me / contact). At the
 * top of the home page nothing is current (her Default variant).
 */
export function SiteNav({ items }: { items: NavItem[] }) {
  const [currentId, setCurrentId] = useState<string | null>(null);
  const pathname = usePathname();
  const onHome = pathname === "/";

  useEffect(() => {
    if (!onHome) return;

    const sections = items
      .filter((item) => item.href.startsWith("#"))
      .map((item) => document.querySelector(item.href))
      .filter((el): el is Element => el !== null);

    if (sections.length === 0) return;

    // Whichever section crosses the middle of the screen is the one being read.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setCurrentId(entry.target.id);
          else setCurrentId((id) => (id === entry.target.id ? null : id));
        }
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 },
    );
    sections.forEach((section) => observer.observe(section));

    // The footer (Contact) is short, so it may never reach the middle: count
    // it as current once the page is scrolled to the bottom.
    const onScroll = () => {
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) setCurrentId("contact");
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [items, onHome]);

  return (
    <nav className="hidden gap-8 sm:flex">
      {items.map((item) => {
        const isHash = item.href.startsWith("#");
        // A hash link only resolves on the home page; from anywhere else it
        // has to go home first. #contact is the footer, which every page has.
        const href = isHash && !onHome && item.href !== "#contact" ? `/${item.href}` : item.href;

        // On a project page, Work is where you are.
        const isCurrent = isHash
          ? onHome
            ? item.href.slice(1) === currentId
            : item.href === "#work" && pathname.startsWith("/work/")
          : pathname === item.href;

        return (
          <a
            key={item.href}
            href={href}
            aria-current={isCurrent ? "page" : undefined}
            className={`text-lg leading-[22px] tracking-[-1px] text-subtle ${
              isCurrent ? "shadow-[inset_0_-1px_0_var(--fg)]" : ""
            }`}
          >
            {item.label}
          </a>
        );
      })}
    </nav>
  );
}
