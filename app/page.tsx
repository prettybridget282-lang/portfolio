import { Hero } from "@/app/components/hero";
import { Intro } from "@/app/components/intro";
import { WhatPeopleSay } from "@/app/components/what-people-say";
import { WorkGrid } from "@/app/components/work-grid";
import {
  ChatGPTLogo,
  ClaudeLogo,
  FigmaLogo,
  GeminiLogo,
  GitHubLogo,
  JitterLogo,
  FramerLogo,
  NotebookLMLogo,
} from "@/app/components/tool-logos";

/** Her tools, in her order (9 Dec). */
const tools = [
  { name: "Figma", Logo: FigmaLogo },
  { name: "Claude", Logo: ClaudeLogo },
  { name: "ChatGPT", Logo: ChatGPTLogo },
  { name: "Gemini", Logo: GeminiLogo },
  { name: "NotebookLM", Logo: NotebookLMLogo },
  { name: "GitHub", Logo: GitHubLogo },
  { name: "Jitter", Logo: JitterLogo },
  { name: "Framer", Logo: FramerLogo },
];
import {
  processSteps,
  testimonials,
} from "@/lib/content";

export default function Home() {
  return (
    <>
      <Intro />
      
      <Hero />

      <WorkGrid />

      <main className="w-full flex-1 bg-work px-4 font-dm lg:px-16">

        {/*
          Process: heading Medium 30/36 -0.9, then her five steps as rows on a
          12-column grid (number col 1, name cols 2-4, detail cols 5-12)
          between her neutral hairlines. Same 64px page sides. 9 Dec: out of
          the blue card again, at her ask.
        */}
        <section id="process" className="scroll-mt-4 pb-[120px] pt-16">
          <h2 className="text-[30px] font-medium leading-9 tracking-[-0.9px] text-fg">
            My Process
          </h2>

          <ol className="mt-6">
            {processSteps.map((step, i) => (
              <li
                key={step.name}
                className={`grid gap-2 py-5 md:grid-cols-12 md:items-baseline md:gap-x-6 ${i > 0 ? "border-t border-header-rule" : ""}`}
              >
                {/* Number and step name 12px apart (9 Dec, her ask); name in Medium, not Bold. */}
                <div className="flex items-baseline gap-3 md:col-span-4">
                  <span className="w-[18px] shrink-0 text-sm font-medium leading-5 text-work-label">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="text-lg font-medium leading-[22px] tracking-[-1px] text-fg">
                    {step.name}
                  </h3>
                </div>
                <p className="text-base leading-[26px] text-subtle md:col-span-8">
                  {step.detail}
                </p>
              </li>
            ))}
          </ol>
        </section>

        {/* What people say: after My Process, before Tools (her order, 9 Dec). */}
        <WhatPeopleSay people={testimonials} />

        {/*
          Tools I reach for (9 Dec, her ask): after abdullahihabiba.com's
          section, but each tool shown with its logo. Same heading as My
          Process; each tool a pill (logo 20px + name 16 Medium) with her
          neutral hairline border, wrapping on small screens.
        */}
        <section id="tools" className="scroll-mt-4 pb-[120px]">
          <h2 className="text-[30px] font-medium leading-9 tracking-[-0.9px] text-fg">
            Tools I reach for
          </h2>
          <ul className="mt-6 flex flex-wrap gap-3">
            {tools.map(({ name, Logo }) => (
              <li
                key={name}
                className="flex items-center gap-2 rounded-full border border-header-rule py-2.5 pl-3.5 pr-4 text-base font-medium leading-[22px] tracking-[-0.5px] text-fg"
              >
                <Logo />
                {name}
              </li>
            ))}
          </ul>
        </section>

      </main>
    </>
  );
}
