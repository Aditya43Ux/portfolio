import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";
import { LineReveal, Reveal, StaggerItem, StaggerList } from "../reveal";
import { ParallaxFrame } from "./parallax-frame";
import { ProjectVisualArt } from "./project-visuals";

export function ProjectEntry({
  project,
  index,
  total,
}: {
  project: Project;
  index: number;
  total: number;
}) {
  const flipped = index % 2 === 1;
  const headingId = `${project.slug}-title`;

  return (
    <article
      id={project.slug}
      aria-labelledby={headingId}
      className="border-t border-line py-14 sm:py-20 lg:py-28"
    >
      {/* Title row */}
      <header className="grid grid-cols-12 gap-x-4 gap-y-6 sm:gap-x-8">
        <Reveal
          className="col-span-12 flex items-baseline justify-between sm:col-span-2 sm:block"
          y={12}
        >
          <p className="font-mono text-sm text-silver">
            {project.number}
            <span className="text-dim"> / {String(total).padStart(2, "0")}</span>
          </p>
          <p className="eyebrow sm:mt-3">{project.category}</p>
        </Reveal>
        <div className="col-span-12 sm:col-span-10">
          <h3
            id={headingId}
            className="text-[clamp(2.5rem,7.2vw,7.2rem)] font-medium leading-[0.92] tracking-[-0.05em]"
          >
            <LineReveal>{project.name}</LineReveal>
          </h3>
          <Reveal delay={0.15} y={12}>
            <p className="mt-3 font-serif text-[clamp(1.35rem,2.4vw,2rem)] italic text-silver">
              {project.tagline}
            </p>
          </Reveal>
        </div>
      </header>

      {/* Body */}
      <div className="mt-12 grid grid-cols-12 gap-x-4 gap-y-12 sm:gap-x-8 lg:mt-16">
        <Reveal
          className={`col-span-12 lg:col-span-7 ${flipped ? "lg:order-1" : "lg:order-2"}`}
          delay={0.1}
        >
          <figure className="lg:sticky lg:top-24">
            <div className="group rounded-[2px] border border-line bg-ink-2 transition-colors duration-500 hover:border-line-strong">
              <div className="flex items-center justify-between border-b border-line px-4 py-3">
                <span className="eyebrow">{project.name}</span>
                <span aria-hidden className="flex gap-1.5">
                  <span className="size-1.5 rounded-full bg-dim" />
                  <span className="size-1.5 rounded-full bg-dim" />
                  <span className="size-1.5 rounded-full bg-mute" />
                </span>
              </div>
              <ParallaxFrame>
                <div className="px-3 py-6 transition-transform duration-700 ease-[var(--ease-out-quint)] group-hover:scale-[1.015] sm:px-6 sm:py-10">
                  <ProjectVisualArt visual={project.visual} title={project.caption} />
                </div>
              </ParallaxFrame>
            </div>
            <figcaption className="mt-3 flex justify-between gap-4 font-mono text-[0.7rem] uppercase tracking-[0.08em] text-mute">
              <span className="whitespace-nowrap">Fig. {project.number}</span>
              <span className="text-right">{project.caption}</span>
            </figcaption>
          </figure>
        </Reveal>

        <div className={`col-span-12 lg:col-span-5 ${flipped ? "lg:order-2" : "lg:order-1"}`}>
          <Reveal>
            <p className="text-[1.08rem] leading-relaxed text-silver">{project.description}</p>
          </Reveal>

          {project.figures && (
            <dl className="mt-10 grid grid-cols-2 border-t border-line">
              {project.figures.map((figure, i) => (
                <Reveal
                  key={figure.label}
                  delay={0.05 * i}
                  y={12}
                  className={`border-b border-line py-5 ${i % 2 === 0 ? "pr-4" : "border-l pl-4 sm:pl-6"}`}
                >
                  <dt className="sr-only">{figure.label}</dt>
                  <dd>
                    <span className="block text-[clamp(1.5rem,2.6vw,2.15rem)] font-medium leading-none tracking-[-0.035em] tabular-nums">
                      {figure.value}
                    </span>
                    <span aria-hidden className="mt-2 block text-xs leading-snug text-mute">
                      {figure.label}
                    </span>
                  </dd>
                </Reveal>
              ))}
            </dl>
          )}

          <h4 className="eyebrow mt-10">Highlights</h4>
          <StaggerList className="mt-4 border-t border-line">
            {project.highlights.map((highlight, i) => (
              <StaggerItem
                key={highlight}
                className="flex gap-4 border-b border-line py-3.5 text-[0.95rem] leading-snug text-silver"
              >
                <span className="pt-0.5 font-mono text-[0.68rem] text-dim">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span>{highlight}</span>
              </StaggerItem>
            ))}
          </StaggerList>

          {project.note && (
            <Reveal y={10}>
              <p className="mt-6 border-l border-line-strong pl-4 text-sm leading-relaxed text-mute">
                {project.note}
              </p>
            </Reveal>
          )}

          <Reveal y={10}>
            <h4 className="sr-only">Technology stack</h4>
            <ul className="mt-8 flex flex-wrap gap-2" aria-label="Technology stack">
              {project.stack.map((tech) => (
                <li
                  key={tech}
                  className="rounded-full border border-line px-3 py-1.5 font-mono text-[0.7rem] tracking-wide text-silver"
                >
                  {tech}
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
              <a
                href={project.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 text-sm font-medium"
              >
                <span className="link-underline">View repository</span>
                <ArrowUpRight
                  aria-hidden
                  className="size-4 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
                <span className="sr-only">for {project.name} on GitHub (opens in a new tab)</span>
              </a>
              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 text-sm font-medium"
                >
                  <span className="link-underline">Live demo</span>
                  <ArrowUpRight aria-hidden className="size-4" />
                  <span className="sr-only">of {project.name} (opens in a new tab)</span>
                </a>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </article>
  );
}
