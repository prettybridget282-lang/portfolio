"use client";

import Image from "next/image";
import { useEffect, useSyncExternalStore } from "react";
import { toggleTheme } from "@/app/components/theme-toggle";

/*
  The opening screen. Figma, Approved screens: "intro page" 581:450 (dark)
  and "intro page light" 581:457. Her illustration of a hand holding a ring
  box with an Enter key in it, plus three things in the corners: the
  light/dark switch (top left), a Sound switch (top right) and the logo with
  "'26 Portfolio / Product Designer x Design Engineer." (bottom left).

  Her frames are 1337 square; on the web the frame is the screen. The picture
  stays square and as big as the screen allows, and the corner pieces keep her
  distances from the screen's edges.

  Clicking the key, or pressing Enter on the keyboard, opens the portfolio.
  It shows once each time someone arrives. After they enter, sessionStorage
  remembers it for that tab, and the inline script in layout.tsx marks <html
  data-entered> before the first paint, so going back to the home page never
  flashes the opening screen again. CSS in globals.css does the hiding, and
  also picks the dark or light picture from <html data-theme>.
*/

// Where the key sits in her image, as a share of its width and height
// (pixels 538-808 across, 578-762 down, of 1254). Same in both pictures.
const KEY = { left: 538 / 1254, top: 578 / 1254, width: 270 / 1254, height: 184 / 1254 };

function enter() {
  try {
    sessionStorage.setItem("entered", "1");
  } catch {
    // Storage can be blocked; the visitor still gets in for this page view.
  }
  document.documentElement.setAttribute("data-entered", "");
  window.scrollTo(0, 0);
}

/*
  The Sound switch remembers its setting. On by default, as in her frames.
  Nothing plays yet: there is no sound file. When there is one, read
  useSoundOn() wherever it plays.
*/
const SOUND_KEY = "sound";
const soundListeners = new Set<() => void>();
function readSoundOn() {
  try {
    return localStorage.getItem(SOUND_KEY) !== "off";
  } catch {
    return true;
  }
}
function subscribeSound(onChange: () => void) {
  soundListeners.add(onChange);
  return () => soundListeners.delete(onChange);
}
export function useSoundOn() {
  return useSyncExternalStore(subscribeSound, readSoundOn, () => true);
}
function toggleSound() {
  try {
    localStorage.setItem(SOUND_KEY, readSoundOn() ? "off" : "on");
  } catch {
    // Storage blocked: the switch can't remember, so it stays as it is.
  }
  soundListeners.forEach((l) => l());
}

export function Intro() {
  const soundOn = useSoundOn();

  // The keyboard's own Enter key works too, unless focus is on one of the
  // corner switches, where Enter should press that switch instead.
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key !== "Enter" || document.documentElement.hasAttribute("data-entered")) return;
      if (e.target instanceof Element && e.target.closest("button, a, input")) return;
      e.preventDefault();
      enter();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div id="intro" className="fixed inset-0 z-[100] grid place-items-center bg-intro-bg font-dm">
      {/* As big as the screen allows while staying square. The page around it
          is the average colour of the picture's edge, and the edges that meet
          the page fade into it, so the picture doesn't sit in a visible box
          (.intro-art in globals.css). */}
      <div className="intro-art relative aspect-square w-[min(100vw,100svh)]">
        <Image
          src="/intro/enter.png"
          alt="A hand holding an open blue ring box. Inside, where the ring would be, is a keyboard Enter key."
          fill
          fetchPriority="high"
          sizes="min(100vw, 100svh)"
          className="intro-dark select-none object-contain"
          draggable={false}
        />
        <Image
          src="/intro/enter-light.png"
          alt="A hand holding an open blue ring box. Inside, where the ring would be, is a keyboard Enter key."
          fill
          fetchPriority="high"
          sizes="min(100vw, 100svh)"
          className="intro-light select-none object-contain"
          draggable={false}
        />
        <button
          type="button"
          onClick={enter}
          aria-label="Enter portfolio"
          className="absolute cursor-pointer rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-intro-fg"
          style={{
            left: `${KEY.left * 100}%`,
            top: `${KEY.top * 100}%`,
            width: `${KEY.width * 100}%`,
            height: `${KEY.height * 100}%`,
          }}
        />
      </div>

      {/* Top left: light/dark switch. Her frames put the 24px icon 64px in
          from the top and left; the 40px button around it keeps it easy to
          hit. Moon (neutrals/100) in dark, sun (neutrals/900) in light. */}
      <button
        type="button"
        onClick={toggleTheme}
        aria-label="Dark mode"
        className="absolute left-2 top-2 grid size-10 cursor-pointer place-items-center text-intro-icon sm:left-14 sm:top-14"
      >
        <svg className="icon-sun" width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M12 19C12.5523 19 13 19.4477 13 20V21C13 21.5523 12.5523 22 12 22C11.4477 22 11 21.5523 11 21V20C11 19.4477 11.4477 19 12 19ZM5.63574 16.9502C6.02627 16.5597 6.66026 16.5597 7.05078 16.9502C7.44086 17.3407 7.4411 17.9739 7.05078 18.3643L6.34277 19.0713C5.95222 19.4615 5.31912 19.4617 4.92871 19.0713C4.53836 18.6809 4.53856 18.0478 4.92871 17.6572L5.63574 16.9502ZM16.9492 16.9502C17.3397 16.5597 17.9737 16.5597 18.3643 16.9502L19.0713 17.6572C19.4614 18.0478 19.4616 18.6809 19.0713 19.0713C18.6809 19.4617 18.0478 19.4615 17.6572 19.0713L16.9492 18.3643C16.5589 17.9739 16.5591 17.3407 16.9492 16.9502ZM12 7C14.7614 7 17 9.23858 17 12C17 14.7614 14.7614 17 12 17C9.23858 17 7 14.7614 7 12C7 9.23858 9.23858 7 12 7ZM4 11C4.55228 11 5 11.4477 5 12C5 12.5523 4.55228 13 4 13H3C2.44772 13 2 12.5523 2 12C2 11.4477 2.44772 11 3 11H4ZM21 11C21.5523 11 22 11.4477 22 12C22 12.5523 21.5523 13 21 13H20C19.4477 13 19 12.5523 19 12C19 11.4477 19.4477 11 20 11H21ZM4.92871 4.92871C5.31915 4.53827 5.95223 4.53843 6.34277 4.92871L7.0498 5.63574C7.44033 6.02627 7.44033 6.65928 7.0498 7.0498C6.65928 7.44033 6.02627 7.44033 5.63574 7.0498L4.92871 6.34277C4.53843 5.95223 4.53827 5.31915 4.92871 4.92871ZM17.6572 4.92871C18.0478 4.53843 18.6808 4.53827 19.0713 4.92871C19.4617 5.31915 19.4616 5.95223 19.0713 6.34277L18.3643 7.0498C17.9737 7.44033 17.3407 7.44033 16.9502 7.0498C16.5597 6.65928 16.5597 6.02627 16.9502 5.63574L17.6572 4.92871ZM12 2C12.5523 2 13 2.44772 13 3V4C13 4.55228 12.5523 5 12 5C11.4477 5 11 4.55228 11 4V3C11 2.44772 11.4477 2 12 2Z"
            fill="currentColor"
          />
        </svg>
        <svg className="icon-moon" width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M10.4736 2.11593C10.8366 2.0603 11.2012 2.20794 11.4229 2.50069C11.6443 2.79343 11.6872 3.18414 11.5352 3.51827C11.1917 4.27323 11 5.11277 11 5.99972C11 9.31342 13.6863 11.9997 17 11.9997C18.2747 11.9997 19.454 11.6037 20.4248 10.9274L20.542 10.8571C20.8237 10.7133 21.1601 10.7103 21.4473 10.8552C21.7752 11.0208 21.986 11.3531 21.9961 11.7204C21.9986 11.8132 22 11.9063 22 11.9997C22 17.5226 17.5228 21.9997 12 21.9997C6.47715 21.9997 2 17.5226 2 11.9997C2.00008 6.99544 5.67508 2.8515 10.4736 2.11593Z"
            fill="currentColor"
          />
        </svg>
      </button>

      {/* Top right: Sound switch (her component 575:378, state=on / state=off):
          "Sound On:" / "Sound Off:", 6px before the icon. Her frames put it
          64px from the top and 38px from the right. */}
      <button
        type="button"
        onClick={toggleSound}
        aria-pressed={soundOn}
        className="absolute right-4 top-4 flex cursor-pointer items-center gap-1.5 text-base leading-[22px] tracking-[-1px] text-intro-control sm:right-[38px] sm:top-16"
      >
        {soundOn ? "Sound On:" : "Sound Off:"}
        {soundOn ? (
          <svg width="24" height="24" viewBox="70 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M80.4268 5.05385C81.5418 4.26344 83.1513 4.80151 83.4824 6.16909L83.5098 6.30385L83.623 7.00014C83.871 8.63115 84 10.301 84 12.0001C84 13.9419 83.8319 15.8454 83.5098 17.6964C83.2545 19.1622 81.5775 19.7621 80.4268 18.9464L77.9414 17.1847C77.7724 17.0649 77.5704 17.0002 77.3633 17.0001H75C73.3432 17.0001 72.0001 15.6569 72 14.0001V10.0001C72 8.34329 73.3431 7.00014 75 7.00014H77.3633C77.5703 7.00009 77.7725 6.9353 77.9414 6.81557L80.4268 5.05385ZM90.7041 7.00503C91.2535 6.95069 91.7433 7.35206 91.7979 7.90151C91.9317 9.24978 92 10.6172 92 12.0001C92 13.3831 91.9317 14.7505 91.7979 16.0988C91.7432 16.6481 91.2534 17.0496 90.7041 16.9953C90.1546 16.9407 89.7533 16.4509 89.8076 15.9015C89.935 14.6187 90 13.317 90 12.0001C90 10.6833 89.935 9.38154 89.8076 8.09878C89.7531 7.54926 90.1546 7.05959 90.7041 7.00503ZM86.7949 8.00307C87.3452 7.95792 87.8286 8.36785 87.874 8.91811C87.9579 9.93448 88 10.9626 88 12.0001C88 13.0377 87.9579 14.0658 87.874 15.0822C87.8285 15.6323 87.3451 16.0423 86.7949 15.9972C86.2446 15.9518 85.8347 15.4684 85.8799 14.9181C85.9592 13.9563 86 12.9829 86 12.0001C86 11.0174 85.9592 10.044 85.8799 9.08217C85.8346 8.53185 86.2446 8.04847 86.7949 8.00307Z"
              fill="currentColor"
            />
          </svg>
        ) : (
          <svg width="24" height="24" viewBox="68 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M78.4268 5.05385C79.5418 4.26344 81.1513 4.80151 81.4824 6.16909L81.5098 6.30385L81.623 7.00014C81.871 8.63115 82 10.301 82 12.0001C82 13.9419 81.8319 15.8454 81.5098 17.6964C81.2545 19.1622 79.5775 19.7621 78.4268 18.9464L75.9414 17.1847C75.7724 17.0649 75.5704 17.0002 75.3633 17.0001H73C71.3432 17.0001 70.0001 15.6569 70 14.0001V10.0001C70 8.34329 71.3431 7.00014 73 7.00014H75.3633C75.5703 7.00009 75.7725 6.9353 75.9414 6.81557L78.4268 5.05385ZM88.293 9.29311C88.6835 8.90259 89.3165 8.9026 89.707 9.29311C90.0976 9.68364 90.0976 10.3166 89.707 10.7072L88.4141 12.0001L89.707 13.2931C90.0976 13.6836 90.0976 14.3167 89.707 14.7072C89.3165 15.0975 88.6834 15.0976 88.293 14.7072L87 13.4142L85.707 14.7072C85.3165 15.0975 84.6834 15.0976 84.293 14.7072C83.9025 14.3167 83.9027 13.6836 84.293 13.2931L85.5859 12.0001L84.293 10.7072C83.9025 10.3167 83.9027 9.68365 84.293 9.29311C84.6835 8.90259 85.3165 8.9026 85.707 9.29311L87 10.5861L88.293 9.29311Z"
              fill="currentColor"
            />
          </svg>
        )}
      </button>

      {/* Bottom left: logo, then two lines of DM Sans 16/22. Her frames put the
          201px-wide block 64px from the left and 31px from the bottom. */}
      <div className="absolute bottom-4 left-4 flex w-[201px] flex-col gap-1 text-base leading-[22px] tracking-[-1px] sm:bottom-[31px] sm:left-16">
        <p className="font-logo text-[40px] leading-8 tracking-normal text-fg">
          Bree <span className="text-xs">💙</span>.
        </p>
        <p className="text-intro-muted">‘26 Portfolio</p>
        <p className="text-intro-fg">Product Designer × Design Engineer.</p>
      </div>
    </div>
  );
}
