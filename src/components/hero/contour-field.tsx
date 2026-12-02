/**
 * The hero's signature visual: a field of slowly drifting contour lines,
 * like isobars on a weather chart. Generated once on the server as plain SVG
 * and animated with CSS only, so it costs no client JavaScript.
 *
 * Performance: the rings are split into two layers that rotate as whole HTML
 * elements (compositor-only transforms), and the soft edge is a CSS mask on the
 * wrapper, so the continuous drift never triggers main-thread repaints.
 */

const SIZE = 800;
const CENTER = SIZE / 2;
const RINGS = 14;
const POINTS = 96;

function ringPath(index: number): string {
  const base = 46 + index * 23;
  // Deterministic "terrain": a few low-frequency waves whose phase shifts per ring.
  const commands: string[] = [];
  for (let i = 0; i <= POINTS; i++) {
    const t = (i / POINTS) * Math.PI * 2;
    const wobble =
      0.085 * Math.sin(3 * t + index * 0.32) +
      0.05 * Math.sin(5 * t - index * 0.21 + 1.3) +
      0.03 * Math.cos(2 * t + index * 0.5) +
      0.018 * Math.sin(9 * t + index);
    const radius = base * (1 + wobble * (0.6 + index / RINGS));
    // Pull the field slightly toward the upper-left so it is not perfectly centred.
    const x = CENTER + radius * Math.cos(t) - index * 2.2;
    const y = CENTER + radius * Math.sin(t) * 0.92 - index * 1.4;
    commands.push(`${i === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  return `${commands.join("")}Z`;
}

const rings = Array.from({ length: RINGS }, (_, index) => ({ index, d: ringPath(index) }));

function RingLayer({ parity }: { parity: 0 | 1 }) {
  return (
    <div className={`contour-layer absolute inset-0 ${parity ? "contour-layer-reverse" : ""}`}>
      <svg
        viewBox={`0 0 ${SIZE} ${SIZE}`}
        className="size-full"
        fill="none"
        aria-hidden="true"
        focusable="false"
      >
        {rings
          .filter(({ index }) => index % 2 === parity)
          .map(({ index, d }) => (
            <path
              key={index}
              d={d}
              pathLength={1}
              className="contour-path"
              stroke="#ecebe6"
              strokeLinejoin="round"
              strokeOpacity={index % 4 === 0 ? 0.55 : 0.26}
              strokeWidth={index % 4 === 0 ? 1.1 : 0.8}
              style={{ animationDelay: `${0.25 + index * 0.07}s` }}
            />
          ))}
      </svg>
    </div>
  );
}

export function ContourField({ className = "" }: { className?: string }) {
  const gridLines = Array.from({ length: 9 }, (_, i) => (i + 1) * (SIZE / 10));
  return (
    <div aria-hidden="true" className={`contour-field ${className}`}>
      {/* Fine reference grid + centre marker (static) */}
      <svg
        viewBox={`0 0 ${SIZE} ${SIZE}`}
        className="absolute inset-0 size-full"
        fill="none"
        focusable="false"
      >
        <g stroke="#ecebe6" strokeOpacity="0.06" strokeWidth="1">
          {gridLines.map((p) => (
            <g key={p}>
              <line x1={p} y1="0" x2={p} y2={SIZE} />
              <line x1="0" y1={p} x2={SIZE} y2={p} />
            </g>
          ))}
        </g>
        <g
          transform={`translate(${CENTER - 10} ${CENTER - 8})`}
          stroke="#ecebe6"
          strokeOpacity="0.6"
        >
          <circle r="3" fill="#ecebe6" stroke="none" />
          <line x1="-34" x2="-12" />
          <line x1="12" x2="34" />
          <line y1="-34" y2="-12" />
          <line y1="12" y2="34" />
        </g>
      </svg>

      <RingLayer parity={0} />
      <RingLayer parity={1} />

      {/* Pulse at the marker — an HTML element so the animation stays on the compositor */}
      <span className="contour-pulse absolute left-[48.75%] top-[49%] size-[4.5%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-bone/50" />
    </div>
  );
}
