import { ArrowUp } from "lucide-react";
import { site } from "@/data/site";

/** Update when the content changes; kept static so the page can be fully prerendered. */
const COPYRIGHT_YEAR = 2026;

export function SiteFooter() {
  return (
    <footer className="overflow-hidden border-t border-line">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Closing wordmark — decorative */}
        <svg
          aria-hidden
          focusable="false"
          viewBox="0 0 1000 158"
          className="mt-10 block h-auto w-full select-none"
        >
          <text
            x="0"
            y="150"
            textLength="1000"
            lengthAdjust="spacingAndGlyphs"
            fill="var(--color-ink-3)"
            style={{ font: "600 200px var(--font-sans)", letterSpacing: "-0.06em" }}
          >
            CHOUDHARY
          </text>
        </svg>

        <div className="flex flex-col gap-6 border-t border-line py-8 text-sm text-mute sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {COPYRIGHT_YEAR} {site.name}. {site.location}.
          </p>
          <p className="hidden md:block">Designed and built with Next.js.</p>
          <a
            href="#top"
            className="group inline-flex items-center gap-2 text-silver hover:text-bone"
          >
            <span className="link-underline">Back to top</span>
            <ArrowUp
              aria-hidden
              className="size-4 transition-transform duration-500 group-hover:-translate-y-0.5"
            />
          </a>
        </div>
      </div>
    </footer>
  );
}
