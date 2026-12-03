import Image from "next/image";
import Link from "next/link";

/*
  Her "work/light" frame (696:4849 on the Design page, 3 Dec): a "Selected
  work" label (Regular 16/22) over one heading (SemiBold 24/24, her 3 Dec
  update to 729:333), then four project cards in two rows of
  two. Each card is exported from her Figma at 2x (public/work/grid) and opens
  that project's case study.

  Her frame (updated 3 Dec): 76px above, 64px below, sides matching the
  header (64px, 16px under 1024px), 4px between label and heading, 64px down
  to the cards, cards 644 x 387 with 12px corners, 24px between columns and
  64px between rows. On phones the cards stack.
*/
const CARDS = [
  { src: "/work/grid/move-naija-green.webp", href: "/work/move-naija", title: "Move Naija", alt: "Move Naija: six shots of the ride-hailing app, on phones held in hands and on its promo cards." },
  { src: "/work/grid/medi-guard-mint.webp", href: "/work/doctor-appointment", title: "Medi-Guard", alt: "Medi-Guard: the home screen, with symptoms, an upcoming appointment and today's medicine." },
  { src: "/work/grid/medi-guard-mint.webp", href: "/work/doctor-appointment", title: "Medi-Guard", alt: "Medi-Guard: the home screen, with symptoms, an upcoming appointment and today's medicine." },
  { src: "/work/grid/move-naija-bright.webp", href: "/work/move-naija", title: "Move Naija", alt: "Move Naija: six shots of the ride-hailing app, on phones held in hands and on its promo cards." },
];

export function WorkGrid() {
  return (
    <section id="work" className="scroll-mt-4 bg-work font-dm">
      <div className="px-4 pb-16 pt-[76px] lg:px-16">
        <p className="text-base leading-[22px] tracking-[-1px] text-work-label">Selected work</p>
        <h2 className="mt-1 text-2xl font-semibold leading-6 tracking-[-2px] text-fg">
          A few things I’ve poured my heart into
        </h2>

        <div className="mt-16 grid gap-6 md:grid-cols-2 md:gap-x-6 md:gap-y-16">
          {CARDS.map((card, i) => (
            <Link key={i} href={card.href} aria-label={`${card.title} case study`} className="relative block aspect-[644/387] overflow-hidden rounded-xl">
              <Image
                src={card.src}
                alt={card.alt}
                fill
                unoptimized
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover"
              />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
