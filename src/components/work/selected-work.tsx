import { projects } from "@/data/projects";
import { SectionHeading } from "../section-heading";
import { Reveal, StaggerItem, StaggerList } from "../reveal";
import { ProjectEntry } from "./project-entry";

export function SelectedWork() {
  return (
    <section id="work" aria-labelledby="work-title" className="py-24 sm:py-32">
      <div className="sheet">
        <SectionHeading
          id="work-title"
          index="03"
          title="Selected Work"
          note="a.k.a. the experiments"
          aside={`${String(projects.length).padStart(2, "0")} write-ups`}
        />

        <div className="mt-12 grid gap-x-10 gap-y-10 sm:mt-16 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <p className="max-w-sm text-[1.05rem] leading-relaxed text-graphite">
              Intelligent applications taken from idea to working software — enterprise tools,
              forecasting systems and machine-learning services. Each one is written up the way
              I&apos;d log an experiment.
            </p>
          </Reveal>

          {/* Table of contents with dotted leaders */}
          <nav aria-label="Project index" className="lg:col-span-8">
            <p className="label mb-3">Contents</p>
            <StaggerList className="border-t-[1.5px] border-ink">
              {projects.map((project) => (
                <StaggerItem key={project.slug}>
                  <a
                    href={`#${project.slug}`}
                    className="group flex items-baseline gap-3 py-3.5 sm:gap-4"
                  >
                    <span className="w-8 shrink-0 font-mono text-xs text-accent">
                      {project.number}
                    </span>
                    <span className="text-lg font-semibold tracking-[-0.02em] transition-transform duration-500 ease-[var(--ease-out-quint)] group-hover:translate-x-1.5 sm:text-xl">
                      <span className="squiggle">{project.name}</span>
                    </span>
                    <span
                      aria-hidden
                      className="min-w-6 flex-1 translate-y-[-0.3em] border-b-2 border-dotted border-rule-strong"
                    />
                    <span className="hidden font-mono text-xs uppercase tracking-[0.05em] text-pencil sm:block">
                      {project.category}
                    </span>
                    <span aria-hidden className="font-mono text-xs text-ink">
                      →
                    </span>
                  </a>
                </StaggerItem>
              ))}
            </StaggerList>
          </nav>
        </div>

        <div className="mt-20 space-y-20 sm:mt-28 sm:space-y-28">
          {projects.map((project, index) => (
            <ProjectEntry
              key={project.slug}
              project={project}
              index={index}
              total={projects.length}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
