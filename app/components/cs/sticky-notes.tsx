/*
  "What people said" on her WhatsApp case study (Figma 984:10, 9 Dec): replies
  to her X post as yellow sticky notes after abdullahihabiba.com, each a little
  tilted with a strip of tape. Her notes are placed freely in Figma, so they're
  drawn here with her numbers: 347 wide, 218 tall, padding 32/24/28, 20 gap,
  2px corners, #EEEA8C, shadow 0 10 18 −6 at 12%, tape 72×16 white 60%.
  9 Dec she asked for WhatsApp green instead of the yellow: #D9FDD3 is
  WhatsApp's own light green (its sent-message bubble). Same in light and dark (paper is paper). Under 768px they stack.
*/
export type Note = { quote: string; name: string; who: string; href?: string; tilt: number; drop: number; tape: number };

export function StickyNotes({ notes }: { notes: Note[] }) {
  return (
    <ul className="grid gap-8 pt-4 md:grid-cols-3 md:gap-[22px] md:pb-5 md:pt-[19px]">
      {notes.map((n) => (
        <li key={n.name} className="relative" style={{ marginTop: n.drop }}>
          <span
            aria-hidden
            className="absolute left-1/2 top-[-3px] z-10 h-4 w-[72px] -translate-x-1/2 bg-white/60 shadow-[0_1px_2px_rgba(0,0,0,0.06)]"
            style={{ rotate: `${n.tape}deg` }}
          />
          <figure
            className="flex min-h-[218px] flex-col gap-5 rounded-[2px] bg-[#d9fdd3] px-6 pb-7 pt-8 shadow-[0_10px_18px_-6px_rgba(0,0,0,0.12)]"
            style={{ rotate: `${n.tilt}deg` }}
          >
            <blockquote className="text-base leading-6 text-[#101011]">{n.quote}</blockquote>
            <figcaption className="flex flex-col gap-0.5 text-sm leading-5">
              <span className="font-medium text-[#101011]">{n.name}</span>
              {n.href ? (
                <a href={n.href} target="_blank" rel="noreferrer" className="w-fit text-[#59595a] underline hover:text-[#101011]">
                  {n.who}
                </a>
              ) : (
                <span className="text-[#59595a] underline">{n.who}</span>
              )}
            </figcaption>
          </figure>
        </li>
      ))}
    </ul>
  );
}
