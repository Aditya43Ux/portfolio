import {
  aboutHighlight,
  aboutParagraphs,
  aboutStatement,
  approach,
  interests,
  skillGroups,
  spokenLanguages,
} from "@/data/profile";
import { SectionHeading } from "./section-heading";
import { MarkerReveal, Reveal, StaggerItem, StaggerList } from "./reveal";

/** Splits the statement so its key phrase can be highlighted. */
function Statement() {
  const at = aboutStatement.indexOf(aboutHighlight);
  if (at === -1) return <>{aboutStatement}</>;
  return (
    <>
      {aboutStatement.slice(0, at)}
      <MarkerReveal delay={0.5}>{aboutHighlight}</MarkerReveal>
      {aboutStatement.slice(at + aboutHighlight.length)}
    </>
  );
}

/** Slightly irregular pencil loop around a word. */
const loops = [
  "rounded-[48%_52%_45%_55%/55%_45%_55%_45%] -rotate-2",
  "rounded-[55%_45%_52%_48%/45%_55%_45%_55%] rotate-1",
  "rounded-[50%_50%_42%_58%/52%_48%_52%_48%] -rotate-1",
];

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="py-24 sm:py-32">
      <div className="sheet">
        <SectionHeading
          id="about-title"
          index="01"
          title="About"
          note="notes on the researcher"
          aside="Background & approach"
        />

        {/* Statement */}
        <Reveal className="mt-12 sm:mt-16">
          <p className="max-w-[24ch] text-[clamp(1.9rem,4vw,3.5rem)] font-semibold leading-[1.1] tracking-[-0.035em]">
            <span aria-hidden className="hand mr-2 text-[1.2em] font-normal text-accent">
              “
            </span>
            <Statement />
            <span aria-hidden className="hand ml-1 text-[1.2em] font-normal text-accent">
              ”
            </span>
          </p>
        </Reveal>

        <div className="mt-14 grid gap-x-12 gap-y-12 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-7">
            {aboutParagraphs.map((paragraph, i) => (
              <Reveal key={i} delay={i * 0.08} y={14}>
                <p className="text-[1.07rem] leading-relaxed text-graphite">{paragraph}</p>
              </Reveal>
            ))}
          </div>

          <Reveal className="lg:col-span-5" y={12}>
            <p className="hand -rotate-2 text-[1.6rem]">things I can&apos;t stop reading about:</p>
            <ul className="mt-4 flex flex-wrap gap-x-3 gap-y-3">
              {interests.map((interest, i) => (
                <li
                  key={interest}
                  className={`border-[1.5px] border-ballpoint/70 px-3.5 py-1.5 text-[0.95rem] font-medium ${loops[i % loops.length]}`}
                >
                  {interest}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        {/* Protocol */}
        <div className="mt-20 sm:mt-28">
          <Reveal
            y={10}
            className="flex items-baseline justify-between gap-4 border-b-[1.5px] border-ink pb-3"
          >
            <h3 className="text-2xl font-bold tracking-[-0.03em]">How I work</h3>
            <span className="label">Protocol · 4 steps</span>
          </Reveal>
          <StaggerList className="grid gap-x-8 gap-y-10 pt-8 sm:grid-cols-2 lg:grid-cols-4">
            {approach.map((step, i) => (
              <StaggerItem key={step.title} className="relative">
                <div className="flex items-center gap-3">
                  <span className="grid size-10 shrink-0 place-items-center rounded-full border-2 border-accent font-mono text-sm font-semibold text-accent">
                    {i + 1}
                  </span>
                  {i < approach.length - 1 && (
                    <svg
                      aria-hidden
                      viewBox="0 0 120 16"
                      preserveAspectRatio="none"
                      className="hidden h-4 flex-1 text-pencil lg:block"
                    >
                      <path
                        d="M2 9 C 30 4, 60 13, 104 8"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={1.5}
                        strokeDasharray="4 4"
                        vectorEffect="non-scaling-stroke"
                      />
                      <path
                        d="M100 3 L 112 8 L 100 13"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={1.5}
                        vectorEffect="non-scaling-stroke"
                      />
                    </svg>
                  )}
                </div>
                <p className="mt-5 text-lg font-bold tracking-[-0.02em]">{step.title}</p>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-graphite">{step.body}</p>
              </StaggerItem>
            ))}
          </StaggerList>
        </div>

        {/* Inventory */}
        <div className="mt-20 sm:mt-28">
          <Reveal
            y={10}
            className="flex items-baseline justify-between gap-4 border-b-[1.5px] border-ink pb-3"
          >
            <h3 className="text-2xl font-bold tracking-[-0.03em]">Skills</h3>
            <span className="label">Lab inventory</span>
          </Reveal>
          <p className="hand mt-4 -rotate-1 text-[1.35rem]">
            no percentages — the experiments below show how they&apos;re used.
          </p>
          <dl className="mt-4">
            {skillGroups.map((group, i) => (
              <Reveal
                key={group.label}
                delay={i * 0.04}
                y={10}
                className="grid gap-2 border-b border-dashed border-rule-strong py-4 sm:grid-cols-[15rem_1fr] sm:gap-8"
              >
                <dt className="flex items-baseline gap-3 font-mono text-[0.78rem] uppercase tracking-[0.05em] text-pencil">
                  <span className="text-accent">{String.fromCharCode(65 + i)}.</span>
                  {group.label}
                </dt>
                <dd className="text-[1.05rem] font-medium leading-relaxed tracking-[-0.01em]">
                  {group.items.map((item, j) => (
                    <span key={item} className="inline-block whitespace-nowrap">
                      {item}
                      {j < group.items.length - 1 && (
                        <span aria-hidden className="px-2 text-pencil">
                          ·
                        </span>
                      )}
                    </span>
                  ))}
                </dd>
              </Reveal>
            ))}
            <Reveal
              y={10}
              className="grid gap-2 border-b border-dashed border-rule-strong py-4 sm:grid-cols-[15rem_1fr] sm:gap-8"
            >
              <dt className="flex items-baseline gap-3 font-mono text-[0.78rem] uppercase tracking-[0.05em] text-pencil">
                <span className="text-accent">{String.fromCharCode(65 + skillGroups.length)}.</span>
                Languages spoken
              </dt>
              <dd className="text-[1.05rem] font-medium leading-relaxed tracking-[-0.01em]">
                {spokenLanguages.join(" · ")}
              </dd>
            </Reveal>
          </dl>
        </div>
      </div>
    </section>
  );
}
