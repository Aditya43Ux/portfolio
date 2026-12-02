import { ArrowDownRight } from "lucide-react";
import { projects } from "@/data/projects";
import { SectionHeading } from "../section-heading";
import { Reveal, StaggerItem, StaggerList } from "../reveal";
import { ProjectEntry } from "./project-entry";

export function SelectedWork() {
  return (
    <section id="work" aria-labelledby="work-title" className="py-24 sm:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <SectionHeading
          id="work-title"
          index="01"
          title="Selected Work"
          aside={`${String(projects.length).padStart(2, "0")} projects`}
        />

        <div className="mt-12 grid grid-cols-12 gap-x-8 gap-y-10 sm:mt-16">
          <Reveal className="col-span-12 lg:col-span-4">
            <p className="max-w-sm text-[1.05rem] leading-relaxed text-silver">
              Intelligent applications taken from idea to working software — enterprise tools,
              forecasting systems and machine-learning services.
            </p>
          </Reveal>

          {/* Project index */}
          <nav aria-label="Project index" className="col-span-12 lg:col-span-8">
            <StaggerList className="border-t border-line">
              {projects.map((project) => (
                <StaggerItem key={project.slug} className="border-b border-line">
                  <a
                    href={`#${project.slug}`}
                    className="group grid grid-cols-[2.5rem_1fr_auto] items-center gap-4 py-4 transition-colors duration-300 sm:grid-cols-[3rem_1fr_14rem_auto]"
                  >
                    <span className="font-mono text-xs text-dim transition-colors group-hover:text-silver">
                      {project.number}
                    </span>
                    <span className="text-lg font-medium tracking-[-0.02em] transition-transform duration-500 ease-[var(--ease-out-quint)] group-hover:translate-x-2 sm:text-xl">
                      {project.name}
                    </span>
                    <span className="hidden text-sm text-mute sm:block">{project.category}</span>
                    <ArrowDownRight
                      aria-hidden
                      className="size-4 text-mute transition-all duration-500 group-hover:rotate-[-45deg] group-hover:text-bone"
                    />
                  </a>
                </StaggerItem>
              ))}
            </StaggerList>
          </nav>
        </div>

        <div className="mt-20 sm:mt-28">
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
