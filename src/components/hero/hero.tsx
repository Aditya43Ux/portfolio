import { ArrowDown, ArrowUpRight } from "lucide-react";
import { intro } from "@/data/profile";
import { projects } from "@/data/projects";
import { site, socialLinks } from "@/data/site";
import { AvailabilityBadge } from "../availability-badge";
import { LocalTime } from "./local-time";
import { TrainingCurve } from "./training-curve";

const keywords = [
  "machine learning",
  "forecasting",
  "NLP",
  "deep learning",
  "FastAPI",
  "React & Next.js",
  "PostgreSQL",
  "data analytics",
];

const d = (seconds: number) => ({ "--d": `${seconds}s` }) as React.CSSProperties;

/** A word circled in red pen. */
function Circled({ children }: { children: React.ReactNode }) {
  return (
    <span className="relative inline-block whitespace-nowrap text-ink">
      {children}
      <svg
        aria-hidden
        viewBox="0 0 200 56"
        preserveAspectRatio="none"
        className="pointer-events-none absolute -inset-x-3 -inset-y-2 h-[calc(100%+1rem)] w-[calc(100%+1.5rem)] overflow-visible"
      >
        <path
          d="M14 34 C 6 16, 70 4, 118 6 C 176 9, 198 20, 194 33 C 190 47, 120 53, 74 50 C 30 47, 4 40, 8 27 C 11 17, 36 9, 62 8"
          pathLength={1}
          className="draw"
          fill="none"
          stroke="var(--color-accent)"
          strokeWidth={2}
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          style={d(1.1)}
        />
      </svg>
    </span>
  );
}

/**
 * Opening page of the notebook. Entirely server-rendered; the entrance
 * animation is CSS (`.rise`, `.draw` in globals.css) so the name paints immediately.
 */
export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative isolate pt-16">
      <div className="sheet">
        {/* Page header, like the top of a notebook page */}
        <div
          className="rise grid grid-cols-2 border-b-[1.5px] border-ink py-3 font-mono text-[0.7rem] uppercase tracking-[0.06em] sm:grid-cols-4"
          style={d(0.05)}
        >
          <p className="py-1 pr-3">
            <span className="text-pencil">Entry </span>№ 001
          </p>
          <p className="py-1 text-right sm:border-l sm:border-rule-strong sm:px-3 sm:text-left">
            <span className="text-pencil">Loc. </span>
            {site.location}
          </p>
          <p className="py-1 pr-3 sm:border-l sm:border-rule-strong sm:px-3">
            <span className="text-pencil">Time </span>
            <LocalTime />
          </p>
          <p className="py-1 text-right sm:border-l sm:border-rule-strong sm:pl-3">
            <span className="text-pencil">Subject </span>AI · ML · Web
          </p>
        </div>

        <div className="grid gap-x-10 gap-y-14 pb-14 pt-10 sm:pt-14 lg:grid-cols-12 lg:pb-20 lg:pt-16">
          <div className="lg:col-span-7">
            <p
              aria-hidden
              className="margin-note hand fade -rotate-6 text-[1.7rem] lg:mt-2 lg:text-[1.6rem]"
              style={d(0.5)}
            >
              hello, I&apos;m —
            </p>

            <h1
              id="hero-title"
              className="rise mt-2 text-[clamp(3rem,7.6vw,7rem)] font-extrabold leading-[0.92] tracking-[-0.05em] lg:mt-0"
              style={d(0.12)}
            >
              Aditya
              <br />
              <span className="relative inline-block">
                Choudhary
                <svg
                  aria-hidden
                  viewBox="0 0 400 20"
                  preserveAspectRatio="none"
                  className="pointer-events-none absolute -bottom-2 left-0 h-4 w-full overflow-visible"
                >
                  <path
                    d="M4 12 C 80 4, 160 16, 240 9 S 360 6, 396 11"
                    pathLength={1}
                    className="draw"
                    fill="none"
                    stroke="var(--color-accent)"
                    strokeWidth={3}
                    strokeLinecap="round"
                    vectorEffect="non-scaling-stroke"
                    style={d(0.8)}
                  />
                </svg>
              </span>
              <span className="text-accent">.</span>
            </h1>

            <p
              className="rise mt-9 max-w-[34ch] text-[clamp(1.35rem,2.3vw,2rem)] font-medium leading-[1.25] tracking-[-0.02em] text-graphite"
              style={d(0.3)}
            >
              AI/ML developer &amp; full-stack engineer who builds{" "}
              <span className="marker text-ink">models</span> that live inside{" "}
              <Circled>real software</Circled>.
            </p>

            <p
              className="rise mt-6 max-w-[52ch] text-[1.05rem] leading-relaxed text-graphite"
              style={d(0.42)}
            >
              {intro}
            </p>

            <div className="rise mt-9 flex flex-wrap items-center gap-4" style={d(0.54)}>
              <a href="#work" className="btn-ink group">
                View my work
                <ArrowDown
                  aria-hidden
                  className="size-4 transition-transform duration-500 group-hover:translate-y-0.5"
                />
              </a>
              <a href="#contact" className="btn-line">
                Contact me
              </a>
            </div>

            <ul
              className="rise mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-medium"
              style={d(0.64)}
            >
              {socialLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1.5"
                  >
                    <span className="squiggle">{link.label}</span>
                    <ArrowUpRight
                      aria-hidden
                      className="size-3.5 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </li>
              ))}
              <li>
                <AvailabilityBadge />
              </li>
            </ul>
          </div>

          {/* Fig. 0 */}
          <figure className="rise relative lg:col-span-5 lg:pt-6" style={d(0.3)}>
            <div className="paper-card relative rotate-[1.2deg] p-4 sm:p-6">
              <span aria-hidden className="tape -top-3 left-1/2 -translate-x-1/2 -rotate-3" />
              <div className="flex items-center justify-between border-b border-rule pb-3">
                <span className="label">Fig. 0 — Training curve</span>
                <span className="label">n = 1</span>
              </div>
              <div className="pt-4">
                <TrainingCurve projectCount={projects.length} />
              </div>
            </div>
            <figcaption className="hand mt-5 rotate-[-1.5deg] text-center text-[1.45rem]">
              loss ↓ as experience ↑ — still training.
            </figcaption>
          </figure>
        </div>

        {/* Keywords, like the line under a paper's abstract */}
        <div
          className="rise flex flex-col gap-2 border-y border-rule-strong py-4 sm:flex-row sm:items-baseline sm:gap-5"
          style={d(0.75)}
        >
          <p className="label shrink-0 text-accent">Keywords —</p>
          <p className="text-[0.95rem] text-graphite">
            {keywords.map((keyword, i) => (
              <span key={keyword} className="inline-block whitespace-nowrap">
                {keyword}
                {i < keywords.length - 1 && (
                  <span aria-hidden className="px-2 text-pencil">
                    ·
                  </span>
                )}
              </span>
            ))}
          </p>
        </div>
      </div>
    </section>
  );
}
