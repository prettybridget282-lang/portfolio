import { Hero } from "@/app/components/hero";
import { Intro } from "@/app/components/intro";
import { Reveal } from "@/app/components/reveal";
import { WorkCard } from "@/app/components/work-card";
import {
  caseStudies,
  processSteps,
  testimonials,
} from "@/lib/content";

function SectionLabel({ index, title }: { index: string; title: string }) {
  return (
    <div className="mb-10 flex items-baseline gap-4 border-t border-rule pt-4">
      <span className="text-xs tracking-widest text-ink-faint">{index}</span>
      <h2 className="text-xs uppercase tracking-[0.2em] text-ink-soft">
        {title}
      </h2>
    </div>
  );
}

export default function Home() {
  const work = [...caseStudies].sort((a, b) => Number(b.year) - Number(a.year));

  return (
    <>
      <Intro />
      
      <Hero />

      <main className="mx-auto w-full max-w-6xl flex-1 px-6">

        {/* Work */}
        <section id="work" className="scroll-mt-24 py-[60px]">
          <h2 className="mb-10 font-hero text-[32px] font-bold leading-tight tracking-[-0.02em] text-ink sm:text-[40px]">
            Projects I&apos;ve worked on
          </h2>

          {/*
            Cards after vladshumov.com/products. items-stretch so every card in
            a row is the same height; each arrives on scroll a beat after the
            one before it.
          */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {work.map((c, i) => (
              <Reveal key={c.slug} delay={(i % 3) * 90} className="h-full">
                <WorkCard study={c} />
              </Reveal>
            ))}
          </div>
        </section>

        {/*
          Process. Structured like the reference at abatisamuel.pro — numbered
          rows, name and detail side by side — but as a plain hairline-divided
          list rather than a bordered card, which matches the rest of this page
          (no panels anywhere else on it).
        */}
        <section id="process" className="scroll-mt-24 pb-[120px] pt-[60px]">
          <h2 className="mb-10 font-hero text-[32px] font-bold leading-tight tracking-[-0.02em] text-ink sm:text-[40px]">
            My Process
          </h2>

          <ol className="border-t border-rule">
            {processSteps.map((step, i) => (
              <li
                key={step.name}
                className="grid gap-2 border-b border-rule py-6 sm:grid-cols-[3rem_1fr_1.6fr] sm:items-baseline sm:gap-8 sm:py-8"
              >
                <span className="text-sm text-ink-faint">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="font-hero text-2xl font-medium leading-tight tracking-[-0.01em]">
                  {step.name}
                </h3>
                <p className="text-base leading-relaxed text-ink-soft">
                  {step.detail}
                </p>
              </li>
            ))}
          </ol>
        </section>

        {/* 04 Testimonials — renders once there are real ones */}
        {testimonials.length > 0 && (
          <section className="scroll-mt-24 py-20">
            <SectionLabel index="03" title="Testimonials" />
            <div className="grid gap-8 sm:grid-cols-2">
              {testimonials.map((t) => (
                <blockquote
                  key={t.name}
                  className="rounded-xl border border-rule bg-paper-raised p-8"
                >
                  <p className="font-hero text-xl leading-snug">
                    “{t.quote}”
                  </p>
                  <footer className="mt-6 text-sm text-ink-soft">
                    {t.name} · {t.title}
                  </footer>
                </blockquote>
              ))}
            </div>
          </section>
        )}
      </main>
    </>
  );
}
