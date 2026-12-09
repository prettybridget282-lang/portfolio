"use client";

import { CardVideo } from "./card-video";

/*
  Medi-Guard card (her frame 890:1147). 7 Dec: motion inside the screen, like
  the Tapah and Move Naija cards. There is no live app, so this is her Figma
  prototype (Medi Guard file, page "Prototype" 943:4263) rebuilt from her own
  layers and recorded frame by frame:
    Home scrolls down to Our Doctors → Our Doctors (list browses) →
    About doctor (sheet scrolls over the photo) → Payment → Payment successful
    (tick pops, card rises) → back Home → MediBot welcome (bot grows in) →
    the chat builds up through her 7 chat states → back Home, loops.
  Source + renderer: ~/mediguard-card (scene.html, render.cjs → frames/;
  compose.cjs → card/). 7 Dec, her ask: phone quality like abdullahihabiba.com,
  so the whole card is now one video: dark titanium iPhone rendered straight on
  (~/mediguard-mockup/shell.html), soft shadow, screen inside. 1288 x 1122, 25.6s. Phone 890px tall
  (~79% of the card; 990 was "too chunky", her 7 Dec note).
*/
export function MediGuardCard({ alt }: { alt: string }) {
  return (
    <CardVideo
      alt={alt}
      src={{ webm: "/work/grid/medi-guard/card-v2.webm", mp4: "/work/grid/medi-guard/card-v2.mp4" }}
      poster="/work/grid/medi-guard/card-v2-poster.webp"
    />
  );
}
