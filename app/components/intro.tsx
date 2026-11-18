"use client";

import Image from "next/image";
import { useEffect } from "react";

/*
  The opening screen (Figma: Design page, "image 4", node 10:15). Her
  1254 x 1254 illustration: a hand holding a ring box with an Enter key in it.
  Clicking the key, or pressing Enter on the keyboard, opens the portfolio.

  It shows once each time someone arrives. After they enter, sessionStorage
  remembers it for that tab, and the inline script in layout.tsx marks <html
  data-entered> before the first paint, so going back to the home page never
  flashes the opening screen again. CSS in globals.css does the hiding.
*/

// Where the key sits in her image, as a share of its width and height
// (pixels 538-808 across, 578-762 down, of 1254).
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

export function Intro() {
  // The keyboard's own Enter key works too, wherever focus is.
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key !== "Enter" || document.documentElement.hasAttribute("data-entered")) return;
      e.preventDefault();
      enter();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div id="intro" className="fixed inset-0 z-[100] grid place-items-center bg-[#0d0d0d]">
      {/* As big as the screen allows while staying square. The page around it
          is the average colour of the image's edge (#0d0d0d), and the edges
          that meet the page fade into it, so the picture doesn't sit in a
          visible box: left and right on wide screens, top and bottom on tall
          ones (.intro-art in globals.css). */}
      <div className="intro-art relative aspect-square w-[min(100vw,100svh)]">
        <Image
          src="/intro/enter.png"
          alt="A hand holding an open blue ring box. Inside, where the ring would be, is a keyboard Enter key."
          fill
          preload
          sizes="min(100vw, 100svh)"
          className="select-none object-contain"
          draggable={false}
        />
        <button
          type="button"
          onClick={enter}
          aria-label="Enter portfolio"
          className="absolute cursor-pointer rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          style={{
            left: `${KEY.left * 100}%`,
            top: `${KEY.top * 100}%`,
            width: `${KEY.width * 100}%`,
            height: `${KEY.height * 100}%`,
          }}
        />
      </div>
    </div>
  );
}
