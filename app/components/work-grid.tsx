import Image from "next/image";
import Link from "next/link";
import { MoveNaijaCard } from "./move-naija-card";
import { TapahCard } from "./tapah-card";
import { BreesFootwearCard, VeryfyCard } from "./veryfy-card";
import { MediGuardCard } from "./medi-guard-card";
import { ComingSoonCard } from "./coming-soon-card";

/*
  Her "work/light" frame (882:833 on the Design page, 3 Dec): "Selected work"
  label (Regular 16/22) 6px over the heading (SemiBold 24/24), 36px down to
  the cards. Cards are 644 x 561 images with 12px corners, a 12px gap, then
  the title (Bold 18/22) and a 2px gap to the description (Regular 12/16).
  24px between columns and rows. "View all" button 64px below.
  Card images exported from her Figma (public/work/grid).
  Veryfy has no case study yet: clicking it says "Coming soon" (9 Dec, her
  ask). "View all" opens /work (9 Dec): every project, laid out like Biba's
  projects page (all-work.tsx). `kind` sorts them into her two filters.
*/
export type WorkCard = {
  src: string; href: string | null; title: string; desc: string; alt: string;
  kind: "mobile" | "web" | "challenge";
  /** One short line for the /work hover caption (from her own desc, no dates). */
  tag: string;
  /** Which side of a cropped cover stays in view. */
  pos?: string;
};

export const CARDS: WorkCard[] = [
  { src: "/work/grid/tapah.webp", href: "/work/tapah", title: "Tapah", tag: "Manifestation app", desc: "Wellbeing: helping people capture, express, and preserve their manifestations through words, voice notes, and visuals.", alt: "Tapah: the painted home screen asking “What are you calling into your life?” on an iPhone.", kind: "web" },
  { src: "/work/grid/veryfy.webp", href: null, title: "Veryfy", tag: "Product verification", desc: "Product Verification app: helping Nigerians identify counterfeit drugs and food products before they buy.", alt: "Veryfy: the landing page, “Know what’s real. Shop with confidence.”, with a product check form.", kind: "web" },
  { src: "/work/grid/move-naija.webp", href: "/work/move-naija", title: "Move Naija", tag: "Ride sharing", desc: "Transportation app: making shared rides safer, simpler, and more accessible for Nigerians.", alt: "Move Naija: a hand holding a phone showing “Share rides. Split fares.”", kind: "mobile" },
  { src: "/work/grid/medi-guard.webp", href: "/work/doctor-appointment", title: "Medi-Guard", tag: "Healthcare", desc: "Healthcare app: an AI-powered healthcare solution for booking doctor appointments and managing patient care.", alt: "Medi-Guard: the home screen, with symptoms, an upcoming appointment and today's medicine.", kind: "mobile" },
];

// Only on /work, after the four home cards.
export const MORE: WorkCard[] = [
  // 9 Dec: the store screenshot cut the sandals off in this card shape. After an audit of a 3D laptop attempt she picked
  // a flat page: the store homepage in the SAME window as the Veryfy card (insets 4.503% / 3.207%) on the store’s olive
  // #56613A. Source ~/brees-shoehub/promo/portfolio-cover/flat/.
  { src: "/work/grid/brees-footwear-v4.webp", href: "/work/brees-footwear", title: "Bree’s Footwear", tag: "Shopify store", desc: "Shopify store: a flats-only shoe store I designed in Figma and built on Shopify with a custom theme.", alt: "Bree’s Footwear: the store homepage, “Easy flats for long, full days.” beside a pair of leather slides, on olive green.", kind: "web" },
  { src: "/work/public-ride-sharing-native.jpg", href: "/work/public-ride-sharing", title: "Move Naija Version 1", tag: "Ride sharing, v1", desc: "Public ride-sharing: making shared public rides in Nigeria more convenient and predictable.", alt: "Move Naija Version 1: public ride-sharing app screens.", kind: "mobile" },
  { src: "/work/nino-fit-v2.jpg", href: "/work/nino", title: "NINO", tag: "Food delivery", desc: "Food delivery: discover and order fresh baked goods from trusted local bakers.", alt: "NINO: food delivery app screens.", kind: "mobile" },
  // Her Figma "View all" design (965:389) puts this alone under Design Challenges; picture from that frame.
  // 9 Dec: cover redone as the pair to Bree's Reader's (sticker headline + 3D bubble-and-clock on her case-study green).
  { src: "/work/grid/whatsapp-v2.webp", href: "/work/whatsapp-scheduled-messages", title: "WhatsApp", tag: "Scheduled messages", desc: "Design challenge: scheduling a message on WhatsApp, three ways in, one form.", alt: "WhatsApp scheduled messages: “Schedule a message” as a sticker, with a 3D chat bubble and clock, on green.", kind: "challenge" },
  // 9 Dec, her ask: her read-aloud Chrome extension, no case study yet → "Coming soon". Cover after AJ's
  // Selar card (sticker headline + 3D object on a grid), in Reader blue; source ~/brees-reader/release/portfolio-cover.
  { src: "/work/grid/brees-reader-v2.webp", href: null, title: "Bree’s Reader", tag: "Chrome extension", desc: "Chrome extension: turns webpages into audio.", alt: "Bree’s Reader: “Listen to any article” as a sticker, with yellow 3D sound bars, on a blue grid.", kind: "challenge" },
];

/** A card's picture alone (her composed cards for the four, covers for the rest). */
export function CardMedia({ card, className = "rounded-xl" }: { card: WorkCard; className?: string }) {
  return (
      <div className={`relative aspect-[644/561] overflow-hidden ${className}`}>
        {card.title === "Move Naija" ? (
          <div className="absolute inset-0 scale-[1.02]"><MoveNaijaCard alt={card.alt} /></div>
        ) : card.title === "Tapah" ? (
          <div className="absolute inset-0 scale-[1.02]"><TapahCard alt={card.alt} /></div>
        ) : card.title === "Medi-Guard" ? (
          <div className="absolute inset-0 scale-[1.02]"><MediGuardCard alt={card.alt} /></div>
        ) : card.title === "Veryfy" ? (
          <div className="absolute inset-0 scale-[1.02]"><VeryfyCard alt={card.alt} /></div>
        ) : card.href === "/work/brees-footwear" ? (
          // Same scroll as Veryfy (9 Dec, her ask); src stays as the still for anything that only takes an image.
          <div className="absolute inset-0 scale-[1.02]"><BreesFootwearCard alt={card.alt} /></div>
        ) : (
          <Image src={card.src} alt={card.alt} fill unoptimized sizes="(min-width: 768px) 50vw, 100vw" className={`scale-[1.02] object-cover ${card.pos ?? ""}`} />
        )}
      </div>
  );
}

function CardBody({ card }: { card: WorkCard }) {
  return (
    <>
      <CardMedia card={card} />
      <h3 className="mt-3 text-lg font-bold leading-[22px] tracking-[-1px] text-fg">{card.title}</h3>
      {/* Descriptions are 14px Regular (her call, 7 Dec). */}
      <p className="mt-1 text-sm font-normal leading-4 tracking-[-0.5px] text-work-label">{card.desc}</p>
    </>
  );
}

export function WorkGrid() {
  return (
    <section id="work" className="scroll-mt-4 bg-work font-dm">
      <div className="px-4 pb-9 pt-16 lg:px-16">
        <p className="text-base leading-[22px] tracking-[-1px] text-work-label">Selected work</p>
        <h2 className="mt-1.5 text-2xl font-semibold leading-6 tracking-[-2px] text-fg">
          A few things I’ve poured my heart into
        </h2>

        <div className="mt-9 grid gap-x-6 gap-y-8 md:grid-cols-2">
          {CARDS.map((card) =>
            card.href ? (
              <Link key={card.title} href={card.href} aria-label={`${card.title} case study`} className="block">
                <CardBody card={card} />
              </Link>
            ) : (
              <ComingSoonCard key={card.title} title={card.title}>
                <CardBody card={card} />
              </ComingSoonCard>
            ),
          )}
        </div>

        <div className="mt-16 flex justify-center">
          <Link
            href="/work"
            className="inline-flex rounded-full bg-fg px-6 py-4 text-base font-semibold leading-[22px] tracking-[-1px] text-work transition-opacity hover:opacity-85"
          >
            View all
          </Link>
        </div>
      </div>
    </section>
  );
}
