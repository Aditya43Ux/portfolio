import { certifications, education } from "@/data/profile";
import { SectionHeading } from "./section-heading";
import { Reveal, StaggerItem, StaggerList } from "./reveal";

export function Education() {
  return (
    <section id="education" aria-labelledby="education-title" className="py-24 sm:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <SectionHeading
          id="education-title"
          index="03"
          title="Education"
          aside="& certifications"
        />

        <div className="mt-14 grid grid-cols-12 gap-x-8 gap-y-16 sm:mt-20">
          {/* Timeline */}
          <div className="col-span-12 lg:col-span-7">
            <Reveal y={10}>
              <h3 className="eyebrow">Education</h3>
            </Reveal>
            <ol className="relative mt-6 border-l border-line">
              {education.map((item, i) => (
                <Reveal
                  as="li"
                  key={item.title}
                  delay={i * 0.1}
                  className="relative pb-12 pl-8 last:pb-0 sm:pl-12"
                >
                  <span
                    aria-hidden
                    className={`absolute -left-[5px] top-1.5 size-[9px] rounded-full border border-bone ${
                      i === 0 ? "bg-bone" : "bg-ink"
                    }`}
                  />
                  <p className="font-mono text-xs tracking-wide text-mute">{item.period}</p>
                  <p className="mt-3 text-[clamp(1.5rem,3vw,2.4rem)] font-medium leading-[1.05] tracking-[-0.035em]">
                    {item.title}
                  </p>
                  <p className="mt-2 font-serif text-xl italic text-silver">{item.place}</p>
                </Reveal>
              ))}
            </ol>
          </div>

          {/* Certifications */}
          <div className="col-span-12 lg:col-span-5">
            <Reveal y={10}>
              <h3 className="eyebrow">Certifications</h3>
            </Reveal>
            <StaggerList className="mt-6 border-t border-line">
              {certifications.map((cert, i) => (
                <StaggerItem
                  key={cert.title}
                  className="grid grid-cols-[2rem_1fr] gap-3 border-b border-line py-4"
                >
                  <span className="pt-1 font-mono text-[0.68rem] text-dim">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span>
                    <span className="block font-medium leading-snug tracking-[-0.01em]">
                      {cert.title}
                    </span>
                    <span className="mt-1 block text-sm text-mute">{cert.issuer}</span>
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
