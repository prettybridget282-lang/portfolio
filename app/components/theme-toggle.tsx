"use client";

import { useSyncExternalStore } from "react";

// Reads the theme straight off <html data-theme>, and re-reads it whenever
// that attribute changes, so the button's state can't drift from the page.
function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}
const isDark = () => document.documentElement.dataset.theme === "dark";

/** True while the page is in dark mode. Shared by the header switch and the opening screen. */
export function useIsDark() {
  return useSyncExternalStore(subscribe, isDark, () => false);
}

/** Flips light/dark and remembers the choice. */
export function toggleTheme() {
  const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = next;
  document.documentElement.style.colorScheme = next;
  try {
    localStorage.setItem("theme", next);
  } catch {
    // Private windows can refuse storage; the switch still works for this visit.
  }
}

/**
 * Her day/night switch (Figma "time=day" / "time=night", 172:1182 / 172:1191).
 * The icon shows the mode you're IN: sun in light, moon in dark.
 *
 * Both icons are always in the markup and CSS picks one from
 * <html data-theme>, which the inline script in layout.tsx sets before the
 * first paint, so the right icon shows with no flash.
 */
export function ThemeToggle() {
  const dark = useIsDark();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Dark mode"
      aria-pressed={dark}
      className="grid size-10 shrink-0 cursor-pointer place-items-center"
    >
      {/* Sun: Figma "General / Mode - Light", #F0CD4F */}
      <svg className="icon-sun" width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M12 19C12.5523 19 13 19.4477 13 20V21C13 21.5523 12.5523 22 12 22C11.4477 22 11 21.5523 11 21V20C11 19.4477 11.4477 19 12 19ZM5.63574 16.9502C6.02627 16.5597 6.66026 16.5597 7.05078 16.9502C7.44086 17.3407 7.4411 17.9739 7.05078 18.3643L6.34277 19.0713C5.95222 19.4615 5.31912 19.4617 4.92871 19.0713C4.53836 18.6809 4.53856 18.0478 4.92871 17.6572L5.63574 16.9502ZM16.9492 16.9502C17.3397 16.5597 17.9737 16.5597 18.3643 16.9502L19.0713 17.6572C19.4614 18.0478 19.4616 18.6809 19.0713 19.0713C18.6809 19.4617 18.0478 19.4615 17.6572 19.0713L16.9492 18.3643C16.5589 17.9739 16.5591 17.3407 16.9492 16.9502ZM12 7C14.7614 7 17 9.23858 17 12C17 14.7614 14.7614 17 12 17C9.23858 17 7 14.7614 7 12C7 9.23858 9.23858 7 12 7ZM4 11C4.55228 11 5 11.4477 5 12C5 12.5523 4.55228 13 4 13H3C2.44772 13 2 12.5523 2 12C2 11.4477 2.44772 11 3 11H4ZM21 11C21.5523 11 22 11.4477 22 12C22 12.5523 21.5523 13 21 13H20C19.4477 13 19 12.5523 19 12C19 11.4477 19.4477 11 20 11H21ZM4.92871 4.92871C5.31915 4.53827 5.95223 4.53843 6.34277 4.92871L7.0498 5.63574C7.44033 6.02627 7.44033 6.65928 7.0498 7.0498C6.65928 7.44033 6.02627 7.44033 5.63574 7.0498L4.92871 6.34277C4.53843 5.95223 4.53827 5.31915 4.92871 4.92871ZM17.6572 4.92871C18.0478 4.53843 18.6808 4.53827 19.0713 4.92871C19.4617 5.31915 19.4616 5.95223 19.0713 6.34277L18.3643 7.0498C17.9737 7.44033 17.3407 7.44033 16.9502 7.0498C16.5597 6.65928 16.5597 6.02627 16.9502 5.63574L17.6572 4.92871ZM12 2C12.5523 2 13 2.44772 13 3V4C13 4.55228 12.5523 5 12 5C11.4477 5 11 4.55228 11 4V3C11 2.44772 11.4477 2 12 2Z"
          fill="#F0CD4F"
        />
      </svg>
      {/* Moon: Figma "General / Mode - Dark", #31CAF5 */}
      <svg className="icon-moon" width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M10.4736 2.11591C10.8366 2.06028 11.2012 2.20792 11.4229 2.50068C11.6443 2.79341 11.6872 3.18412 11.5352 3.51825C11.1917 4.27322 11 5.11275 11 5.9997C11 9.31341 13.6863 11.9997 17 11.9997C18.2747 11.9997 19.454 11.6037 20.4248 10.9274L20.542 10.8571C20.8237 10.7133 21.1601 10.7103 21.4473 10.8552C21.7752 11.0208 21.986 11.3531 21.9961 11.7204C21.9986 11.8132 22 11.9063 22 11.9997C22 17.5225 17.5228 21.9997 12 21.9997C6.47715 21.9997 2 17.5225 2 11.9997C2.00008 6.99543 5.67508 2.85148 10.4736 2.11591Z"
          fill="#31CAF5"
        />
      </svg>
    </button>
  );
}
