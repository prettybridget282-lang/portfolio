"use client";

import { useRef, useState } from "react";

/*
  A work card with no case study yet (Veryfy, 9 Dec, her ask). Restyled the
  same day after ajanwachuku.work's locked projects ("aj's still writing"):
  on hover the whole picture dims under 70% near-black and a white pill with
  a padlock sits 40px up from the bottom, centred. His numbers: overlay
  rgba(6,6,6,.7) fading in over 0.18s; pill white, radius 40, padding
  10/12/10/10, 16px lock, 14px Medium, −0.28px tracking, text #0F0D13.
  Ours says "Coming soon" (her words). Clicking opens nothing; on a phone a
  tap shows it for a moment, and keyboard focus shows it too.
*/
export function ComingSoonCard({
  title,
  children,
  rounded = "rounded-xl",
}: {
  title: string;
  children: React.ReactNode;
  /** The picture's corners, so the dimming matches them. */
  rounded?: string;
}) {
  const [shown, setShown] = useState(false);
  const timer = useRef<number | null>(null);

  function tap() {
    setShown(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setShown(false), 1800);
  }

  return (
    <button
      type="button"
      onClick={tap}
      aria-label={`${title}: case study coming soon`}
      className="group relative block w-full cursor-pointer text-left"
    >
      {children}
      {/* Over the picture only (the card's top box, the picture's shape), not its caption. */}
      <LockedOverlay shown={shown} className={`top-0 aspect-[644/561] ${rounded}`} />
    </button>
  );
}

/** The dimming + padlock pill. `className` places it (the /work tiles put it inside their picture). */
export function LockedOverlay({ shown, className = "" }: { shown: boolean; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute inset-x-0 flex items-end justify-center overflow-hidden bg-[rgba(6,6,6,0.7)] pb-10 transition-opacity duration-[180ms] ease-out group-hover:opacity-100 group-focus-visible:opacity-100 ${className} ${
        shown ? "opacity-100" : "opacity-0"
      }`}
    >
      <span className="flex items-center gap-1.5 rounded-[40px] bg-white py-2.5 pl-2.5 pr-3 text-sm font-medium leading-[17px] tracking-[-0.28px] text-[#0f0d13]">
        <Padlock />
        Coming soon
      </span>
    </span>
  );
}

function Padlock() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M5 7V5a3 3 0 0 1 6 0v2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <rect x="3" y="7" width="10" height="7.5" rx="1.75" fill="currentColor" />
      <circle cx="8" cy="10.4" r="1.1" fill="#fff" />
      <path d="M8 10.8v1.6" stroke="#fff" strokeWidth="1.1" strokeLinecap="round" />
    </svg>
  );
}
