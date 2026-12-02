import { ArrowUpRight } from "lucide-react";
import { site, socialLinks } from "@/data/site";
import { LineReveal, Reveal } from "../reveal";
import { CopyEmail } from "./copy-email";

export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="relative overflow-hidden border-t border-line-strong py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <Reveal y={8} className="flex items-center justify-between">
          <span className="eyebrow">(04)</span>
          <span className="eyebrow">Contact</span>
        </Reveal>

        <h2
          id="contact-title"
          className="mt-10 max-w-[14ch] text-[clamp(3rem,9.4vw,9.6rem)] font-medium leading-[0.9] tracking-[-0.055em]"
        >
          <LineReveal>Have an</LineReveal>
          <LineReveal delay={0.08}>
            <span className="font-serif font-normal italic tracking-[-0.02em] text-silver">
              interesting
            </span>
          </LineReveal>
          <LineReveal delay={0.16}>problem to solve?</LineReveal>
        </h2>

        <div className="mt-14 grid grid-cols-12 gap-x-8 gap-y-12 sm:mt-20">
          <Reveal className="col-span-12 md:col-span-5" delay={0.1}>
            <p className="max-w-md text-[1.08rem] leading-relaxed text-silver">
              I&apos;m always interested in building useful products, exploring new technologies and
              collaborating on meaningful engineering projects.
            </p>
          </Reveal>

          <Reveal className="col-span-12 md:col-span-7" delay={0.2}>
            <p className="eyebrow">Write to me</p>
            <a
              href={`mailto:${site.email}`}
              className="group mt-4 flex items-start justify-between gap-4 border-b border-line-strong pb-5 transition-colors duration-500 hover:border-bone"
            >
              <span className="break-all text-[clamp(1.25rem,3.1vw,2.6rem)] font-medium leading-tight tracking-[-0.035em]">
                {site.email}
              </span>
              <ArrowUpRight
                aria-hidden
                className="mt-1 size-7 shrink-0 text-mute transition-all duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-bone sm:size-9"
              />
            </a>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <CopyEmail email={site.email} />
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex h-11 items-center gap-2 rounded-full border border-line-strong px-5 text-sm transition-colors duration-300 hover:border-bone"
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
          </Reveal>
        </div>
      </div>
    </section>
  );
}
