import spec from "./tapah.json";
import type { CsContext, SpecNode } from "@/app/components/cs/spec-node";

// Built from her approved proposal frame 951:2 (8 Dec: type + Bookum-style screen panels), which grew from
// her Tapah frames light 491:238 / dark 491:360. The headline stays out of the build at her request.
const d = "/work/cs/tapah/";
const img = (name: string, alt = "") => ({ light: `${d}${name}.webp`, alt });

export const tapah = {
  title: "Tapah/ Manifestation app",
  bottom: 80,
  header: "back" as const,
  spec: spec as unknown as SpecNode,
  nav: [
    { id: "overview", label: "Overview", node: "951:33" },
    { id: "role", label: "My role", node: "951:46" },
    { id: "duration", label: "Duration", node: "951:52" },
    { id: "tools", label: "Tools", node: "951:75" },
    { id: "visual-designs", label: "Visual designs", node: "951:95" },
    { id: "learned", label: "What I learned", node: "951:119" },
  ],
  // Her "Visit Tapah" button (953:300) opens the live app.
  links: { "960:6": "https://tapah.vercel.app" },
  assets: {
    "960:8": { light: `${d}up-right.svg`, dark: `${d}up-right-dark.svg` },
    "951:51": img("laptop", "Tapah on a laptop"),
    "951:99": img("phone", "Tapah on a phone"),
    "951:110": img("monitor", "Tapah on a desktop monitor"),
    "951:103": img("m-splash", "Mobile: painted splash screen"),
    "951:104": img("m-list", "Mobile: saved manifestations list"),
    "951:105": img("m-writing", "Mobile: writing a manifestation"),
    "951:107": img("m-stickers", "Mobile: sticker picker"),
    "951:108": img("m-search", "Mobile: search results"),
    "951:109": img("m-settings", "Mobile: settings"),
    "951:114": img("w-list", "Web: saved manifestations list"),
    "951:115": img("w-writing", "Web: writing a manifestation"),
    "951:117": img("w-voice", "Web: reviewing a voice note"),
    "951:118": img("w-stickers", "Web: sticker picker"),
  },
  // Her slot 491:280 holds the Tapah intro v2 film (~/tapah-film/out/tapah-intro-v2.mp4, with her
  // voiceover). Her slot is 4:3 with the video fill set to Fill: the 16:9 film covers it, sides trimmed, no bars.
  video: {
    "951:44": { mp4: `${d}intro-v2.mp4`, poster: `${d}intro-v2-poster.webp`, label: "Tapah intro film", sound: true, fit: "cover", bg: "#000" },
  } as CsContext["video"],
};
