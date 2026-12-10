import spec from "./whatsapp-scheduled-messages.json";
import type { CsContext, SpecNode } from "@/app/components/cs/spec-node";
import { StickyNotes } from "@/app/components/cs/sticky-notes";

// Built from her Figma frame 968:418 (Design page, 9 Dec), a copy of the approved Tapah proposal.
// Screens are full-size captures of the 3 Oct prototype commit (b9782ba), the same ones in her panels.
const d = "/work/cs/whatsapp-scheduled-messages/";
const img = (name: string, alt = "") => ({ light: `${d}${name}.webp`, alt });

export const whatsapp = {
  title: "WhatsApp/ Scheduled messages",
  bottom: 80,
  header: "back" as const,
  spec: spec as unknown as SpecNode,
  // Her sidebar also lists "What I learned", but the frame has no such section yet, so it's left out.
  nav: [
    { id: "overview", label: "Overview", node: "968:449" },
    { id: "problem", label: "The problem", node: "969:422" },
    { id: "role", label: "My role", node: "968:466" },
    { id: "three-ways-in", label: "Three ways in", node: "968:524" },
    { id: "before-it-shipped", label: "Before it shipped", node: "968:473" },
  ],
  assets: {
    // Phone shrunk to 87% (9 Dec, she said it nearly filled the frame); hero-v2 is made from hero.webp.
    // Her hero picture without the stray white "Tapah" text (968:465) left over from the Tapah frame.
    "968:464": img("hero-v2", "The schedule form over the Chats list: a calendar with Thursday 15 October picked, time 17:00."),
    "968:531": img("s1-1", "Solution 1: the Scheduled tab's empty state, with Schedule a message"),
    "968:532": img("s1-2", "Solution 1: the schedule form, Saturday 3 October at 10:00"),
    "968:533": img("s1-3", "Solution 1: the chat showing the message marked Scheduled"),
    "968:535": img("s2-1", "Solution 2: the attach sheet with Schedule message beside Photos and Camera"),
    "968:536": img("s2-2", "Solution 2: the schedule form, addressed to this chat"),
    "968:537": img("s2-3", "Solution 2: both scheduled messages waiting in the chat"),
    "969:434": img("s3-1", "Solution 3: a message typed, ready to send"),
    "969:435": img("s3-2", "Solution 3: holding Send shows Schedule message"),
    "969:436": img("s3-3", "Solution 3: the form opens with the typed draft"),
  },
  video: {} as CsContext["video"],
  custom: {
    "984:10": (
      <StickyNotes
        notes={[
          { quote: "“A really innovative idea, Bridget. Would love to see this feature integrated into WhatsApp.”", name: "David Dotimi", who: "Website Designer, on X", tilt: -1.5, drop: 0, tape: 2.3 },
          { quote: "“This is a good idea ngl”", name: "Supreme", who: "@supremeUAA, on X", href: "https://x.com/supremeUAA", tilt: 1.2, drop: 9, tape: -1.8 },
          { quote: "“yes, for messages written late at night that don’t need to wake someone up. being able to edit or cancel before sending would matter too”", name: "Adelt", who: "@8d_lt, on X", href: "https://x.com/8d_lt", tilt: -0.6, drop: 3, tape: 0.9 },
        ]}
      />
    ),
  },
};
