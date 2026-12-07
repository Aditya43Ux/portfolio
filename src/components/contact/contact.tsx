import { ArrowUpRight } from "lucide-react";
import { site, socialLinks } from "@/data/site";
import { LocalTime } from "../hero/local-time";
import { Reveal } from "../reveal";
import { SectionHeading } from "../section-heading";
import { CopyEmail } from "./copy-email";

/** Solid centre plus a band of half-circle holes along every edge. */
const perforation: React.CSSProperties = {
  WebkitMask:
    "linear-gradient(#000 0 0) content-box, radial-gradient(circle at 5px 5px, transparent 2.6px, #000 3px) -5px -5px / 10px 10px",
  mask: "linear-gradient(#000 0 0) content-box, radial-gradient(circle at 5px 5px, transparent 2.6px, #000 3px) -5px -5px / 10px 10px",
};

/** Perforated postage stamp. */
function Stamp() {
  return (
    <div
      aria-hidden
      className="relative h-[7.25rem] w-24 rotate-[4deg] bg-card p-1.5 shadow-[0_6px_14px_-8px_rgb(26_29_41/0.5)]"
      style={perforation}
    >
      <div className="flex h-full flex-col justify-between bg-accent p-2 text-card">
        <svg viewBox="0 0 60 34" className="w-full">
          <path
            d="M4 4 C 14 26, 26 28, 56 30"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <circle cx="56" cy="30" r="3" fill="currentColor" />
        </svg>
        <div className="font-mono leading-none">
          <span className="block text-[0.5rem] tracking-[0.12em]">LAB POST</span>
          <span className="mt-1 block text-lg font-semibold">{site.initials}</span>
        </div>
      </div>
    </div>
  );
}

/** Round postmark with wavy cancellation lines. */
function Postmark() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 220 120"
      className="pointer-events-none absolute -left-24 top-4 w-52 -rotate-12 text-ink opacity-55"
    >
      <defs>
        <path id="postmark-ring" d="M60 60 m-40 0 a40 40 0 1 1 80 0 a40 40 0 1 1 -80 0" />
      </defs>
      <circle cx="60" cy="60" r="50" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="60" cy="60" r="30" fill="none" stroke="currentColor" strokeWidth="1" />
      <text
        fontSize="10.5"
        letterSpacing="2.4"
        fill="currentColor"
        style={{ fontFamily: "var(--font-mono)" }}
      >
        <textPath href="#postmark-ring">GUJARAT · INDIA · GUJARAT · INDIA ·</textPath>
      </text>
      <text
        x="60"
        y="64"
        textAnchor="middle"
        fontSize="12"
        fontWeight="600"
        fill="currentColor"
        style={{ fontFamily: "var(--font-mono)" }}
      >
        IST
      </text>
      {[38, 52, 66, 80].map((y) => (
        <path
          key={y}
          d={`M116 ${y} q 12 -7 24 0 t 24 0 t 24 0 t 24 0`}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        />
      ))}
    </svg>
  );
}

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="py-24 sm:py-32">
      <div className="sheet">
        <SectionHeading
          id="contact-title"
          index="04"
          title="Contact"
          note="send word!"
          aside="Correspondence"
        />

        <Reveal y={30} className="mt-12 sm:mt-16">
          <div className="paper-card relative grid -rotate-[0.4deg] overflow-hidden md:grid-cols-2">
            {/* Message side */}
            <div className="p-6 sm:p-10 md:border-r-[1.5px] md:border-dashed md:border-rule-strong">
              <p className="text-[clamp(2rem,4.4vw,3.6rem)] font-extrabold leading-[1.02] tracking-[-0.045em]">
                Have an{" "}
                <span className="hand inline-block -rotate-3 text-[1.25em] font-bold text-accent">
                  interesting
                </span>{" "}
                problem to solve?
              </p>
              <p className="mt-6 max-w-md text-[1.05rem] leading-relaxed text-graphite">
                I&apos;m always interested in building useful products, exploring new technologies
                and collaborating on meaningful engineering projects.
              </p>
              <p className="hand mt-8 text-[1.7rem]">— Aditya</p>
            </div>

            {/* Address side */}
            <div className="relative p-6 sm:p-10">
              <div className="flex justify-end">
                <div className="relative">
                  <Postmark />
                  <Stamp />
                </div>
              </div>

              <dl className="mt-8 space-y-1">
                <div className="flex items-baseline gap-4 border-b border-rule-strong py-3">
                  <dt className="label w-12 shrink-0">To</dt>
                  <dd className="font-semibold">{site.name}</dd>
                </div>
                <div className="flex items-baseline gap-4 border-b border-rule-strong py-3">
                  <dt className="label w-12 shrink-0">Email</dt>
                  <dd className="min-w-0">
                    <a
                      href={`mailto:${site.email}`}
                      className="group inline-flex items-baseline gap-2 break-all text-[clamp(1.05rem,2vw,1.4rem)] font-bold tracking-[-0.02em]"
                    >
                      <span className="squiggle">{site.email}</span>
                      <ArrowUpRight
                        aria-hidden
                        className="size-4 shrink-0 self-center text-accent transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      />
                    </a>
                  </dd>
                </div>
                <div className="flex items-baseline gap-4 border-b border-rule-strong py-3">
                  <dt className="label w-12 shrink-0">Where</dt>
                  <dd className="text-graphite">
                    {site.location} · <LocalTime />
                  </dd>
                </div>
              </dl>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <CopyEmail email={site.email} />
                {socialLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-line group h-11 text-sm"
                  >
                    {link.label}
                    <ArrowUpRight
                      aria-hidden
                      className="size-4 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
