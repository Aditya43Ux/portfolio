import { ArrowUp } from "lucide-react";
import { site } from "@/data/site";

/** Update when the content changes; kept static so the page can be fully prerendered. */
const COPYRIGHT_YEAR = 2026;

export function SiteFooter() {
  return (
    <footer className="pb-10">
      <div className="sheet">
        {/* Sign-off */}
        <div className="flex flex-col items-center py-14 text-center sm:py-20">
          <p className="label">— end of entry —</p>
          <p
            aria-hidden
            className="hand mt-6 -rotate-3 text-[clamp(3.5rem,9vw,6.5rem)] leading-none text-ink"
          >
            Aditya C.
          </p>
          <svg aria-hidden viewBox="0 0 300 16" className="mt-1 w-[min(20rem,70vw)] text-accent">
            <path
              d="M4 10 C 60 2, 120 14, 180 8 S 270 4, 296 9"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </div>

        <div className="flex flex-col gap-4 border-t-[1.5px] border-ink pt-6 font-mono text-xs uppercase tracking-[0.05em] text-pencil sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {COPYRIGHT_YEAR} {site.name} · {site.location}
          </p>
          <p className="hidden md:block">Written in Next.js on graph paper</p>
          <a href="#top" className="group inline-flex items-center gap-2 text-ink">
            <span className="squiggle">Back to page 1</span>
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
