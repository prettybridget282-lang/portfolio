import spec from "./move-naija.json";
import type { CsContext, SpecNode } from "@/app/components/cs/spec-node";

const d = "/work/cs/move-naija/";
const both = (name: string, ext = "webp", alt = "") => ({ light: `${d}${name}-light.${ext}`, dark: `${d}${name}-dark.${ext}`, alt });
const one = (name: string, alt = "") => ({ light: `${d}${name}.webp`, alt });

export const moveNaija = {
  title: "Move Naija/ Public Ride Hailing app",
  bottom: 0,
  spec: spec as unknown as SpecNode,
  nav: [
    { id: "overview", label: "Overview", node: "453:1287" },
    { id: "problem", label: "Problem", node: "453:1323" },
    { id: "goal", label: "Goal", node: "453:1345" },
    { id: "approach", label: "My Approach", node: "453:1368" },
    { id: "solution", label: "Solution", node: "453:1414" },
    { id: "outcome", label: "Outcome", node: "453:1496" },
    { id: "learned", label: "What I learned", node: "453:1538" },
    { id: "next", label: "What's next", node: "460:522" },
  ],
  // "Visit Move Naija" button: build only (not in her Figma), copied from Tapah's 960:6. Re-add after any re-extract.
  links: { "mn-visit": "https://move-naija-jet.vercel.app" },
  assets: {
    "mn-visit-icon": { light: `${d}up-right.svg`, dark: `${d}up-right-dark.svg` },
    "453:1298": both("promo", "webp", "Move Naija promo screens"),
    "453:1344": one("offers", "Driver offers on a phone held in hand"),
    "453:1372": both("dream", "webp"),
    "453:1393": one("info"),
    "453:1398": one("booking-v1", "Booking screen, first version"),
    "453:1401": one("booking-v2", "Booking screen, second version"),
    "453:1408": one("offers-v1", "Offers screen, first version"),
    "453:1411": one("splash-v2", "Splash screen held in hand"),
    "453:1419": both("rings", "webp", "Fare ideas"),
    "453:1455": one("amber", "Low-fare request sheet"),
    "453:1474": both("shield", "png"),
    "453:1481": both("share", "png"),
    "453:1491": both("phone", "png"),
    "453:1506": both("reviews", "webp", "Test rider reviews"),
  },
  // Prototype recording for her video slot 453:1502: the real app (~/move-naija) driven through
  // search → seats → bid → offers → accept → arriving, in a silver phone. Made in ~/mn-case/proto.
  video: {
    "453:1502": { webm: `${d}prototype-v2.webm`, mp4: `${d}prototype-v2.mp4`, poster: `${d}prototype-v2-poster.webp`, label: "Move Naija prototype: a rider searches for Rumuola, picks a bus, names a fare of ₦400, compares driver offers and accepts one" },
  } as CsContext["video"],
};
