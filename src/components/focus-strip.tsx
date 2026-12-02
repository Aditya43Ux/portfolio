const areas = [
  "Machine Learning",
  "Forecasting",
  "Natural Language Processing",
  "FastAPI",
  "React & Next.js",
  "Data Analytics",
  "PostgreSQL",
  "Deep Learning",
];

/** A slow, quiet ticker of focus areas between the hero and the work. */
export function FocusStrip() {
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {areas.map((area) => (
        <li key={area} className="flex items-center whitespace-nowrap">
          <span className="px-6 text-sm text-mute sm:px-8">{area}</span>
          <span aria-hidden className="text-dim">
            ✦
          </span>
        </li>
      ))}
    </ul>
  );

  return (
    <div className="border-y border-line py-5" aria-label="Focus areas">
      <div className="overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
        <div className="marquee-track flex w-max">
          {row(false)}
          {row(true)}
        </div>
      </div>
    </div>
  );
}
