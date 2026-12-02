import { LineReveal, Reveal } from "./reveal";

/** Large editorial section title: "(01)  Selected Work ———— 04 projects". */
export function SectionHeading({
  id,
  index,
  title,
  aside,
}: {
  id: string;
  index: string;
  title: string;
  aside?: string;
}) {
  return (
    <div className="border-t border-line-strong pt-6">
      <Reveal y={8} className="flex items-center justify-between">
        <span className="eyebrow">({index})</span>
        {aside && <span className="eyebrow">{aside}</span>}
      </Reveal>
      <h2
        id={id}
        className="mt-6 text-[clamp(3rem,10vw,10rem)] font-medium leading-[0.88] tracking-[-0.055em]"
      >
        <LineReveal>{title}</LineReveal>
      </h2>
    </div>
  );
}
