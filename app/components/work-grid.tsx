import Image from "next/image";
import Link from "next/link";

/*
  Her "work/light" frame (696:4849 on the Design page, 3 Dec): a small
  "Selected work" label, one heading, then four project cards in two rows of
  two. Each card is exported from her Figma at 2x (public/work/grid) and opens
  that project's case study.

  Her frame: 64px padding all round, 4px between label and heading, 32px down
  to the cards, cards 644 x 387 with 24px between columns and 32px between
  rows. On phones the cards stack.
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
      <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-16">
        <p className="text-xs font-semibold leading-4 tracking-[-0.5px] text-work-label">Selected work</p>
        <h2 className="mt-1 text-lg font-bold leading-[22px] tracking-[-1px] text-fg">
          A few things I’ve poured my heart into
        </h2>

        <div className="mt-8 grid gap-6 md:grid-cols-2 md:gap-x-6 md:gap-y-8">
          {CARDS.map((card, i) => (
            <Link key={i} href={card.href} aria-label={`${card.title} case study`} className="relative block aspect-[644/387] overflow-hidden">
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
