import spec from "./medi-guard.json";
import type { CsContext, SpecNode } from "@/app/components/cs/spec-node";

// Her Medi-Guard case-study frames: light 511:258, dark 513:2. Only the sitemap and the icon rows
// change in her dark frame; every other picture is the same in both.
const d = "/work/cs/medi-guard/";
const img = (name: string, alt = "") => ({ light: `${d}${name}.webp`, alt });
const both = (name: string, ext: string, alt = "") => ({ light: `${d}${name}-light.${ext}`, dark: `${d}${name}-dark.${ext}`, alt });

const swatches: CsContext["assets"] = {};
for (let i = 0; i < 15; i++) {
  swatches[`511:${584 + i}`] = img(`accent-${i + 1}`);
  swatches[`511:${604 + i}`] = img(`neutral-${i + 1}`);
}

export const mediGuard = {
  title: "Medi Guard/ Hospital app",
  bottom: 0,
  spec: spec as unknown as SpecNode,
  nav: [
    { id: "overview", label: "Overview", node: "511:295" },
    { id: "role", label: "My role", node: "511:339" },
    { id: "duration", label: "Duration", node: "511:344" },
    { id: "challenge", label: "Challenge", node: "511:361" },
    { id: "research", label: "Research", node: "511:370" },
    { id: "solution", label: "Solution", node: "511:473" },
    { id: "visual-designs", label: "Visual designs", node: "511:569" },
    { id: "learned", label: "What I learned", node: "511:1394" },
  ],
  assets: {
    "511:309": img("hero", "Medi-Guard: your healthcare, simplified"),
    "511:366": img("screens-1", "Medi-Guard home, doctors and MediBot screens"),
    "511:699": img("screens-2", "Medi-Guard sign-in, security and booking screens"),
    "511:496": both("ia", "webp", "Medi-Guard sitemap: Homepage, Appointment, Prescription and Profile, with their screens"),
    "511:706": img("row-1", "Selected screens, row 1"),
    "511:878": img("row-2", "Selected screens, row 2"),
    "511:1050": img("row-3", "Selected screens, row 3"),
    "511:1222": img("row-4", "Selected screens, row 4"),
    "511:415": img("persona-1", "Folarin Falana"),
    "511:467": img("persona-2", "Tiwatope Balogun"),
    "511:635": both("icons-1", "png", "Medi-Guard icon set"),
    "511:679": both("icons-2", "png"),
    ...swatches,
  },
  video: {} as CsContext["video"],
};
