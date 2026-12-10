import type { CsContext, SpecNode } from "@/app/components/cs/spec-node";
import { moveNaija } from "./move-naija";
import { mediGuard } from "./medi-guard";
import { tapah } from "./tapah";
import { whatsapp } from "./whatsapp-scheduled-messages";
import { nino, moveNaijaV1, breesFootwear } from "./older";

type Study = {
  title: string;
  header?: "arrows" | "back";
  bottom?: number;
  spec: SpecNode;
  nav: { id: string; label: string; node: string }[];
  assets: CsContext["assets"];
  video: CsContext["video"];
  links?: CsContext["links"];
  custom?: CsContext["custom"];
};

/** Her Figma numbered lists restart per text layer; number them in reading order. */
function numberLists(n: SpecNode, c = { i: 0 }): SpecNode {
  if (n.li === "O") return { ...n, li: ++c.i };
  return n.k ? { ...n, k: n.k.map((k) => numberLists(k, c)) } : n;
}

/** Projects whose case study is her new Figma page, in work-grid order. Others keep the old template. */
export const v2Studies: Record<string, Study> = {
  tapah,
  "move-naija": moveNaija,
  "doctor-appointment": mediGuard, // the Medi-Guard card links here
  "whatsapp-scheduled-messages": whatsapp, // Figma only until 9 Dec; on /work under Design challenges
  nino, // 9 Dec: old write-up laid out in the new system (from-content.tsx)
  "public-ride-sharing": moveNaijaV1, // Move Naija V1, same
  "brees-footwear": breesFootwear, // 9 Dec: her Figma 516:2 wording + rules, in the same system
};

export function getV2(slug: string) {
  const s = v2Studies[slug];
  return s && { ...s, spec: numberLists(s.spec) };
}
