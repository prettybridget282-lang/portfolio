"use client";

import { PhoneVideo } from "./phone-video";

/*
  Tapah card (her frame 901:2199). 7 Dec: she wanted motion inside the screen,
  like abdullahihabiba.com, not swapped pictures. So this is a real screen
  recording of the Tapah app (~/calling-in, local build) at iPhone size
  (390 x 844 @2x, iPhone safe areas 47/34px), driven by a script:
  the living home → Write a manifestation → typing "My studio is full of
  light." → send → "A garden that feeds us." → send → a sticker → Save → the
  saved list builds in with "Manifestation saved". 16.7s, and the end
  cross-fades into the start so the loop has no jump.
  Recorded by scratchpad trec.cjs; flow.webm / flow.mp4 / flow-poster.webp.
*/
export function TapahCard({ alt }: { alt: string }) {
  return (
    <PhoneVideo
      alt={alt}
      base="/work/grid/tapah/base.webp"
      src={{ webm: "/work/grid/tapah/flow.webm", mp4: "/work/grid/tapah/flow.mp4" }}
      poster="/work/grid/tapah/flow-poster.webp"
      x={212}
      y={84}
      statusBar
    />
  );
}
