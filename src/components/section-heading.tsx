import { LineReveal, MarkerReveal, Reveal } from "./reveal";

/**
 * Notebook section title: "§ 01 ———" with the title underneath, a highlighter
 * stroke sweeping behind it, and a handwritten note in the margin.
 */
export function SectionHeading({
  id,
  index,
  title,
  note,
  aside,
}: {
  id: string;
  index: string;
  title: string;
  /** Handwritten note shown in the left margin (inline on small screens). */
  note?: string;
  /** Small mono label at the right end of the rule. */
  aside?: string;
}) {
  return (
    <div>
      <Reveal y={8} className="flex items-center gap-4">
        <span className="font-mono text-sm font-semibold text-accent">§ {index}</span>
        <span aria-hidden className="h-px flex-1 bg-rule-strong" />
        {aside && <span className="label">{aside}</span>}
      </Reveal>

      {note && (
        <Reveal y={6} delay={0.25} className="margin-note mt-5 lg:mt-7">
          <p aria-hidden className="hand -rotate-3 text-[1.45rem] lg:text-[1.35rem]">
            {note}
          </p>
        </Reveal>
      )}

      <h2
        id={id}
        className="mt-3 text-[clamp(2.75rem,7.5vw,6.75rem)] font-extrabold leading-[0.95] tracking-[-0.045em] lg:mt-5"
      >
        <LineReveal>
          <MarkerReveal>{title}</MarkerReveal>
        </LineReveal>
      </h2>
    </div>
  );
}
