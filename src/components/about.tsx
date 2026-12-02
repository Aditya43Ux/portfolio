import {
  aboutParagraphs,
  aboutStatement,
  approach,
  interests,
  skillGroups,
  spokenLanguages,
} from "@/data/profile";
import { SectionHeading } from "./section-heading";
import { Reveal, StaggerItem, StaggerList } from "./reveal";

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="py-24 sm:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <SectionHeading id="about-title" index="02" title="About" aside="Background & approach" />

        {/* Statement */}
        <div className="mt-14 grid grid-cols-12 gap-x-8 gap-y-10 sm:mt-20">
          <Reveal className="col-span-12 lg:col-span-9 lg:col-start-4">
            <p className="font-serif text-[clamp(1.9rem,4.2vw,3.75rem)] leading-[1.08] tracking-[-0.01em]">
              {aboutStatement}
            </p>
          </Reveal>

          <Reveal className="col-span-12 lg:col-span-3 lg:row-start-2" y={12}>
            <p className="eyebrow">Interests</p>
            <ul className="mt-4 space-y-1.5 text-sm text-silver">
              {interests.map((interest) => (
                <li key={interest}>{interest}</li>
              ))}
            </ul>
          </Reveal>

          <div className="col-span-12 space-y-5 md:columns-2 md:gap-8 md:space-y-0 lg:col-span-9 lg:col-start-4 lg:row-start-2">
            {aboutParagraphs.map((paragraph, i) => (
              <Reveal key={i} delay={i * 0.08} y={14}>
                <p className="break-inside-avoid text-[1.05rem] leading-relaxed text-silver md:mb-5">
                  {paragraph}
                </p>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Approach */}
        <div className="mt-20 grid grid-cols-12 gap-x-8 gap-y-8 sm:mt-28">
          <Reveal className="col-span-12 lg:col-span-3" y={10}>
            <h3 className="eyebrow">How I work</h3>
          </Reveal>
          <StaggerList className="col-span-12 grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2 lg:col-span-9 lg:grid-cols-4">
            {approach.map((step, i) => (
              <StaggerItem key={step.title} className="flex flex-col bg-ink p-6 lg:min-h-60">
                <span className="font-mono text-xs text-dim">{String(i + 1).padStart(2, "0")}</span>
                <div className="mt-10 lg:mt-16">
                  <p className="text-lg font-medium tracking-[-0.02em]">{step.title}</p>
                  <p className="mt-2 text-sm leading-relaxed text-mute">{step.body}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerList>
        </div>

        {/* Skills */}
        <div className="mt-20 grid grid-cols-12 gap-x-8 gap-y-8 sm:mt-28">
          <Reveal className="col-span-12 lg:col-span-3" y={10}>
            <h3 className="eyebrow">Skills</h3>
            <p className="mt-4 max-w-[16rem] text-sm leading-relaxed text-mute">
              Grouped by area. No percentages — the projects above show how they are used.
            </p>
          </Reveal>
          <dl className="col-span-12 border-t border-line lg:col-span-9">
            {skillGroups.map((group, i) => (
              <Reveal
                key={group.label}
                delay={i * 0.04}
                y={10}
                className="grid gap-2 border-b border-line py-5 sm:grid-cols-[14rem_1fr] sm:gap-8"
              >
                <dt className="text-sm text-mute">{group.label}</dt>
                <dd className="text-[1.05rem] leading-relaxed tracking-[-0.01em]">
                  {group.items.map((item, j) => (
                    <span key={item} className="inline-block whitespace-nowrap">
                      {item}
                      {j < group.items.length - 1 && (
                        <span aria-hidden className="px-2 text-dim">
                          /
                        </span>
                      )}
                    </span>
                  ))}
                </dd>
              </Reveal>
            ))}
            <Reveal
              y={10}
              className="grid gap-2 border-b border-line py-5 sm:grid-cols-[14rem_1fr] sm:gap-8"
            >
              <dt className="text-sm text-mute">Languages</dt>
              <dd className="text-[1.05rem] leading-relaxed tracking-[-0.01em]">
                {spokenLanguages.join(", ")}
              </dd>
            </Reveal>
          </dl>
        </div>
      </div>
    </section>
  );
}
