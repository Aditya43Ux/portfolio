import { ArrowDown, ArrowUpRight } from "lucide-react";
import { intro } from "@/data/profile";
import { site, socialLinks } from "@/data/site";
import { AvailabilityBadge } from "../availability-badge";
import { ContourField } from "./contour-field";
import { LocalTime } from "./local-time";

/**
 * Opening screen. Entirely server-rendered; the entrance animation is CSS
 * (see `.rise` in globals.css) so the name paints immediately for LCP.
 */
export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden pt-16"
    >
      <ContourField className="pointer-events-none absolute -right-[38%] top-[6%] -z-10 aspect-square w-[150vw] max-w-none opacity-70 sm:-right-[22%] sm:w-[110vw] lg:-right-[8%] lg:top-[2%] lg:w-[min(64vw,980px)]" />

      <div className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col px-5 sm:px-8 lg:px-12">
        {/* Meta row */}
        <div
          className="rise grid grid-cols-2 gap-4 border-b border-line py-5 sm:grid-cols-3"
          style={{ "--d": "0.1s" } as React.CSSProperties}
        >
          <p className="eyebrow">
            <span className="text-dim">Based in</span>
            <br />
            <span className="text-silver">{site.location}</span>
          </p>
          <p className="eyebrow text-right sm:text-center">
            <span className="text-dim">Local time</span>
            <br />
            <span className="text-silver">
              <LocalTime />
            </span>
          </p>
          <p className="eyebrow hidden text-right sm:block">
            <span className="text-dim">Focus</span>
            <br />
            <span className="text-silver">AI · ML · Full-stack</span>
          </p>
        </div>

        {/* Name */}
        <div className="flex flex-1 flex-col justify-center py-10 sm:py-14">
          <h1
            id="hero-title"
            className="text-[clamp(3.4rem,14.6vw,15.5rem)] font-semibold uppercase leading-[0.84] tracking-[-0.055em]"
          >
            <span className="block overflow-hidden">
              <span className="rise-line block" style={{ "--d": "0.15s" } as React.CSSProperties}>
                Aditya
              </span>
            </span>
            <span className="block overflow-hidden">
              <span
                className="rise-line block text-silver"
                style={{ "--d": "0.27s" } as React.CSSProperties}
              >
                Choudhary
              </span>
            </span>
          </h1>
        </div>

        {/* Bottom block */}
        <div className="grid gap-10 border-t border-line py-8 pb-10 md:grid-cols-12 md:gap-8 lg:py-10">
          <p
            className="rise font-serif text-[clamp(2rem,4.2vw,3.6rem)] italic leading-[1.02] tracking-[-0.01em] text-bone md:col-span-6 lg:col-span-5"
            style={{ "--d": "0.45s" } as React.CSSProperties}
          >
            AI/ML Developer
            <br />
            <span className="text-mute">&amp;</span> Full-Stack Engineer
          </p>

          <div
            className="rise flex flex-col gap-8 md:col-span-6 lg:col-span-5 lg:col-start-8"
            style={{ "--d": "0.6s" } as React.CSSProperties}
          >
            <p className="max-w-md text-[1.05rem] leading-relaxed text-silver">{intro}</p>

            <div className="flex flex-wrap gap-3">
              <a
                href="#work"
                className="group inline-flex h-12 items-center gap-3 rounded-full bg-bone pl-6 pr-5 text-sm font-medium text-ink transition-colors duration-300 hover:bg-white"
              >
                View My Work
                <ArrowDown
                  aria-hidden
                  className="size-4 transition-transform duration-500 ease-[var(--ease-out-quint)] group-hover:translate-y-0.5"
                />
              </a>
              <a
                href="#contact"
                className="group inline-flex h-12 items-center gap-3 rounded-full border border-line-strong px-6 text-sm font-medium transition-colors duration-300 hover:border-bone"
              >
                Contact Me
              </a>
            </div>

            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-silver">
              {socialLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1.5 transition-colors hover:text-bone"
                  >
                    <span className="link-underline">{link.label}</span>
                    <ArrowUpRight
                      aria-hidden
                      className="size-3.5 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </li>
              ))}
              <li className="sm:hidden">
                <AvailabilityBadge />
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
