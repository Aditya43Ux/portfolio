import { certifications, education } from "@/data/profile";
import { SectionHeading } from "./section-heading";
import { Reveal, StaggerItem, StaggerList } from "./reveal";

/** Hand-ticked checkbox. */
function CheckedBox() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className="size-6 shrink-0">
      <rect
        x="3"
        y="5"
        width="16"
        height="16"
        rx="1.5"
        fill="var(--color-card)"
        stroke="var(--color-ink)"
        strokeWidth="1.5"
      />
      <path
        d="M6 13 C 8 14, 10 16, 11 19 C 13 12, 17 6, 22 2"
        fill="none"
        stroke="var(--color-ballpoint)"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Education() {
  return (
    <section id="education" aria-labelledby="education-title" className="py-24 sm:py-32">
      <div className="sheet">
        <SectionHeading
          id="education-title"
          index="02"
          title="Education"
          note="the training data"
          aside="& certifications"
        />

        <div className="mt-12 grid gap-x-14 gap-y-16 sm:mt-16 lg:grid-cols-12">
          {/* Timeline */}
          <div className="lg:col-span-7">
            <Reveal y={10}>
              <h3 className="label text-ink">Log</h3>
            </Reveal>
            <ol className="relative mt-6 before:absolute before:bottom-2 before:left-[7px] before:top-2 before:border-l-2 before:border-dashed before:border-rule-strong">
              {education.map((item, i) => (
                <Reveal
                  as="li"
                  key={item.title}
                  delay={i * 0.1}
                  className="relative pb-12 pl-10 last:pb-0 sm:pl-12"
                >
                  <span
                    aria-hidden
                    className={`absolute left-0 top-1 size-4 rounded-full border-2 border-accent ${
                      i === 0 ? "bg-accent" : "bg-paper"
                    }`}
                  />
                  <p className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-accent">
                    {item.period}
                  </p>
                  <p className="mt-2 text-[clamp(1.5rem,3vw,2.3rem)] font-extrabold leading-[1.05] tracking-[-0.035em]">
                    {item.title}
                  </p>
                  <p className="hand mt-1.5 text-[1.5rem]">{item.place}</p>
                </Reveal>
              ))}
            </ol>
          </div>

          {/* Certifications as a ticked checklist */}
          <div className="lg:col-span-5">
            <Reveal y={10}>
              <h3 className="label text-ink">Certifications</h3>
            </Reveal>
            <StaggerList className="paper-card mt-6 -rotate-[0.6deg] px-5 py-3 sm:px-6">
              {certifications.map((cert) => (
                <StaggerItem
                  key={cert.title}
                  className="flex gap-4 border-b border-dashed border-rule-strong py-4 last:border-b-0"
                >
                  <CheckedBox />
                  <span>
                    <span className="block font-semibold leading-snug tracking-[-0.01em]">
                      {cert.title}
                    </span>
                    <span className="mt-0.5 block font-mono text-xs text-pencil">
                      {cert.issuer}
                    </span>
                  </span>
                </StaggerItem>
              ))}
            </StaggerList>
          </div>
        </div>
      </div>
    </section>
  );
}
