"use client";

import { PhoneVideo } from "./phone-video";

/*
  Move Naija card. 7 Dec (audit point 1): the hand-photo slides (her frame
  901:2244, still in base.webp + slide-1..6.webp if she wants them back) were
  replaced by a real screen recording of the app (~/move-naija dev, /?skip=1)
  at iPhone size: home map → Where to? → "Rumuola" → ride sheet → Bus → raise
  the offer to ₦400 → Find driver → drivers viewing → an offer arrives →
  Accept → "Arriving in 2 min". 21.2s, the end cross-fades into the start.
  Recorded by scratchpad mrec.cjs. phone-base.webp is Tapah's phone shell on
  this card's green, so the screen box is the same (x 212, y 84).
*/
export function MoveNaijaCard({ alt }: { alt: string }) {
  return (
    <PhoneVideo
      alt={alt}
      base="/work/grid/move-naija/phone-base.webp"
      src={{ webm: "/work/grid/move-naija/flow.webm", mp4: "/work/grid/move-naija/flow.mp4" }}
      poster="/work/grid/move-naija/flow-poster.webp"
      x={212}
      y={84}
      statusBar
    />
  );
}
