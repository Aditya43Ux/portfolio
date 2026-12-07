import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";
import { LineReveal, Reveal, StaggerItem, StaggerList } from "../reveal";
import { ParallaxFrame } from "./parallax-frame";
import { ProjectVisualArt } from "./project-visuals";

function Heading({ children }: { children: React.ReactNode }) {
  return (
    <h4 className="label flex items-center gap-2 text-ink">
      <span aria-hidden className="text-accent">
        §
      </span>
      {children}
    </h4>
  );
}

/** Hand-drawn tick in blue ballpoint. */
function Tick() {
  return (
    <svg aria-hidden viewBox="0 0 20 20" className="mt-0.5 size-4 shrink-0 text-ballpoint">
      <path
        d="M3 11 C 5 12, 7 14, 8 16 C 10 11, 13 6, 18 3"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** One project, written up as a taped-in experiment page. */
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
    <article id={project.slug} aria-labelledby={headingId} className="scroll-mt-24">
      <Reveal y={6} className="margin-note mt-10 hidden lg:block">
        <p aria-hidden className="hand -rotate-6 text-[1.6rem] text-accent">
          exp. {project.number}
          <span className="block text-[1.1rem] text-ballpoint">
            of {String(total).padStart(2, "0")}
          </span>
        </p>
      </Reveal>

      <Reveal y={30}>
        <div
          className={`paper-card relative px-5 pb-8 pt-9 transition-transform duration-700 ease-[var(--ease-out-quint)] hover:rotate-0 sm:px-8 sm:pb-10 lg:px-10 ${
            flipped ? "lg:rotate-[0.35deg]" : "lg:-rotate-[0.3deg]"
          }`}
        >
          <span aria-hidden className="tape -top-3 -left-3 -rotate-[24deg] sm:-left-6" />
          <span aria-hidden className="tape -top-3 -right-3 rotate-[22deg] sm:-right-6" />

          {/* Title block */}
          <header>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="label">{project.category}</p>
              <span className="stamp -rotate-[4deg]">
                Exp-{project.number}
                <span className="sr-only"> of {total}</span>
              </span>
            </div>
            <h3
              id={headingId}
              className="mt-5 text-[clamp(2.2rem,5.4vw,4.6rem)] font-extrabold leading-[0.95] tracking-[-0.045em]"
            >
              <LineReveal>{project.name}</LineReveal>
            </h3>
            <p className="hand mt-2 text-[clamp(1.45rem,2.4vw,1.9rem)]">{project.tagline}</p>
          </header>

          <div className="mt-10 grid gap-x-12 gap-y-12 border-t border-dashed border-rule-strong pt-10 lg:grid-cols-12">
            {/* Write-up */}
            <div className={`lg:col-span-6 ${flipped ? "lg:order-2" : "lg:order-1"}`}>
              <Heading>Objective</Heading>
              <p className="mt-3 text-[1.05rem] leading-relaxed text-graphite">
                {project.description}
              </p>

              {project.figures && (
                <>
                  <div className="mt-9">
                    <Heading>Results</Heading>
                  </div>
                  <dl className="mt-3 grid grid-cols-2 gap-px border-[1.5px] border-ink bg-ink">
                    {project.figures.map((figure) => (
                      <div key={figure.label} className="bg-card p-4">
                        <dt className="sr-only">{figure.label}</dt>
                        <dd>
                          <span className="block text-[clamp(1.4rem,2.4vw,2rem)] font-extrabold leading-none tracking-[-0.035em] tabular-nums">
                            {figure.value}
                          </span>
                          <span aria-hidden className="mt-2 block text-xs leading-snug text-pencil">
                            {figure.label}
                          </span>
                        </dd>
                      </div>
                    ))}
                  </dl>
                </>
              )}

              <div className="mt-9">
                <Heading>What I built</Heading>
              </div>
              <StaggerList className="mt-3 space-y-2.5">
                {project.highlights.map((highlight) => (
                  <StaggerItem
                    key={highlight}
                    className="flex gap-3 text-[0.97rem] leading-snug text-graphite"
                  >
                    <Tick />
                    <span>{highlight}</span>
                  </StaggerItem>
                ))}
              </StaggerList>

              <div className="mt-9">
                <Heading>Apparatus</Heading>
              </div>
              <ul className="mt-3 flex flex-wrap gap-2" aria-label="Technology stack">
                {project.stack.map((tech) => (
                  <li
                    key={tech}
                    className="border border-dashed border-rule-strong bg-paper px-2.5 py-1 font-mono text-[0.72rem] text-ink"
                  >
                    {tech}
                  </li>
                ))}
              </ul>

              <div className="mt-9 flex flex-wrap gap-x-8 gap-y-3">
                <a
                  href={project.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 font-semibold"
                >
                  <span className="squiggle">View repository</span>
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
                    className="group inline-flex items-center gap-2 font-semibold"
                  >
                    <span className="squiggle">Live demo</span>
                    <ArrowUpRight aria-hidden className="size-4" />
                    <span className="sr-only">of {project.name} (opens in a new tab)</span>
                  </a>
                )}
              </div>
            </div>

            {/* Figure + caveats */}
            <div className={`lg:col-span-6 ${flipped ? "lg:order-1" : "lg:order-2"}`}>
              <figure className="lg:sticky lg:top-24">
                <div className="graph group relative border-[1.5px] border-ink">
                  <ParallaxFrame>
                    <div className="px-3 py-6 transition-transform duration-700 ease-[var(--ease-out-quint)] group-hover:scale-[1.015] sm:px-6 sm:py-8">
                      <ProjectVisualArt visual={project.visual} title={project.caption} />
                    </div>
                  </ParallaxFrame>
                </div>
                <figcaption className="mt-3 flex items-baseline gap-3">
                  <span className="label shrink-0 text-ink">Fig. {index + 1}</span>
                  <span className="hand text-[1.3rem]">{project.caption}</span>
                </figcaption>

                {project.note && (
                  <div className="relative mt-8 rotate-[1.4deg] bg-[#fff2a6] px-5 pb-5 pt-6 shadow-[0_14px_24px_-16px_rgb(26_29_41/0.5)]">
                    <span aria-hidden className="tape -top-3 left-8 h-5 w-16 -rotate-6" />
                    <p className="hand text-[1.35rem] text-accent">Caveats —</p>
                    <p className="hand mt-1 text-[1.3rem] leading-[1.2] text-ink">{project.note}</p>
                  </div>
                )}
              </figure>
            </div>
          </div>
        </div>
      </Reveal>
    </article>
  );
}
