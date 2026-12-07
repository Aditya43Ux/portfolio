/**
 * The hero's signature visual: a hand-annotated training-loss curve, as if
 * plotted in a lab notebook. Loss goes down as experience goes up.
 * Plain server-rendered SVG; the pen strokes draw themselves with CSS (`.draw`).
 */

const W = 560;
const H = 430;
const L = 58;
const R = 528;
const T = 36;
const B = 356;

const INK = "currentColor";
const BLUE = "var(--color-ballpoint)";
const RED = "var(--color-accent)";
const hand = { fontFamily: "var(--font-hand)" } as const;
const mono = { fontFamily: "var(--font-mono)" } as const;

/** Smooth, slightly noisy loss in [0, 1] for progress v in [0, 1]. */
const loss = (v: number) =>
  0.86 * Math.exp(-3.3 * v) + 0.11 + 0.022 * Math.sin(41 * v) * Math.exp(-1.2 * v);
const px = (v: number) => L + v * (R - L);
const py = (value: number) => B - value * (B - T);
const point = (v: number) => [px(v), py(loss(v))] as const;

function curve(offset: (v: number) => number) {
  const steps = 90;
  return Array.from({ length: steps + 1 }, (_, i) => {
    const v = i / steps;
    return `${i === 0 ? "M" : "L"}${px(v).toFixed(1)} ${py(loss(v) + offset(v)).toFixed(1)}`;
  }).join("");
}

const train = curve(() => 0);
const validation = curve((v) => 0.035 + 0.05 * v);

function Note({
  x,
  y,
  children,
  color = BLUE,
  size = 27,
  rotate = -3,
  delay,
}: {
  x: number;
  y: number;
  children: React.ReactNode;
  color?: string;
  size?: number;
  rotate?: number;
  delay: number;
}) {
  return (
    <text
      x={x}
      y={y}
      fill={color}
      fontSize={size}
      transform={`rotate(${rotate} ${x} ${y})`}
      style={{ ...hand, animationDelay: `${delay}s` }}
      className="fade"
    >
      {children}
    </text>
  );
}

function Arrow({ d, color = BLUE, delay }: { d: string; color?: string; delay: number }) {
  return (
    <path
      d={d}
      pathLength={1}
      className="draw"
      stroke={color}
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
      style={{ "--d": `${delay}s` } as React.CSSProperties}
    />
  );
}

export function TrainingCurve({ projectCount }: { projectCount: number }) {
  const start = point(0.02);
  const models = point(0.3);
  const shipped = point(0.62);
  const now = point(1);

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={`Training curve: loss falls as experience grows — from starting a B.Tech in 2023, to first ML models, to ${projectCount} shipped projects, to now.`}
      className="h-auto w-full text-ink"
      fill="none"
    >
      {/* Axes */}
      <g stroke={INK} strokeWidth={1.4} strokeLinecap="round">
        <path d={`M${L} ${T - 14} V${B} H${R + 16}`} />
        <path d={`M${L - 5} ${T - 6} L${L} ${T - 16} L${L + 5} ${T - 6}`} />
        <path d={`M${R + 6} ${B - 5} L${R + 16} ${B} L${R + 6} ${B + 5}`} />
      </g>
      {Array.from({ length: 9 }, (_, i) => (
        <line
          key={i}
          x1={px((i + 1) / 10)}
          x2={px((i + 1) / 10)}
          y1={B}
          y2={B + 6}
          stroke={INK}
          strokeOpacity={0.5}
        />
      ))}
      <text
        x={L - 22}
        y={(T + B) / 2}
        transform={`rotate(-90 ${L - 22} ${(T + B) / 2})`}
        textAnchor="middle"
        fontSize={11}
        letterSpacing="0.12em"
        fill={INK}
        fillOpacity={0.6}
        style={mono}
      >
        LOSS
      </text>
      <text
        x={L}
        y={B + 28}
        fontSize={11}
        letterSpacing="0.1em"
        fill={INK}
        fillOpacity={0.6}
        style={mono}
      >
        2023
      </text>
      <text
        x={(L + R) / 2}
        y={B + 28}
        textAnchor="middle"
        fontSize={11}
        letterSpacing="0.12em"
        fill={INK}
        fillOpacity={0.6}
        style={mono}
      >
        EXPERIENCE →
      </text>
      <text
        x={R}
        y={B + 28}
        textAnchor="end"
        fontSize={11}
        letterSpacing="0.1em"
        fill={INK}
        fillOpacity={0.6}
        style={mono}
      >
        NOW
      </text>

      {/* Curves */}
      <path
        d={validation}
        className="fade"
        stroke={INK}
        strokeOpacity={0.35}
        strokeWidth={1.3}
        strokeDasharray="5 4"
        style={{ animationDelay: "1s" }}
      />
      <path
        d={train}
        pathLength={1}
        className="draw"
        stroke={INK}
        strokeWidth={2.4}
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{ "--d": "0.35s" } as React.CSSProperties}
      />
      <g fontSize={10} style={mono} fill={INK} fillOpacity={0.55} letterSpacing="0.08em">
        <line x1={R - 150} x2={R - 128} y1={T + 4} y2={T + 4} stroke={INK} strokeWidth={2.4} />
        <text x={R - 122} y={T + 7.5}>
          TRAIN
        </text>
        <line
          x1={R - 72}
          x2={R - 50}
          y1={T + 4}
          y2={T + 4}
          stroke={INK}
          strokeOpacity={0.45}
          strokeDasharray="3 3"
        />
        <text x={R - 44} y={T + 7.5}>
          VAL
        </text>
      </g>

      {/* Milestones */}
      {[start, models, shipped].map(([x, y], i) => (
        <circle
          key={i}
          cx={x}
          cy={y}
          r={4}
          fill="var(--color-card)"
          stroke={INK}
          strokeWidth={1.6}
        />
      ))}

      <Note x={start[0] + 40} y={start[1] + 6} delay={1.1} rotate={-2}>
        B.Tech CSE begins
      </Note>
      <Arrow
        d={`M${start[0] + 36} ${start[1] + 2} Q ${start[0] + 22} ${start[1] - 8} ${start[0] + 9} ${start[1] - 2}`}
        delay={1.2}
      />

      <Note x={models[0] + 34} y={models[1] - 56} delay={1.35}>
        first ML models
      </Note>
      <Arrow
        d={`M${models[0] + 46} ${models[1] - 48} C ${models[0] + 30} ${models[1] - 36}, ${models[0] + 14} ${models[1] - 26}, ${models[0] + 5} ${models[1] - 9}`}
        delay={1.45}
      />

      <Note x={shipped[0] - 18} y={shipped[1] - 62} delay={1.6} rotate={-4}>
        {projectCount} projects shipped
      </Note>
      <Arrow
        d={`M${shipped[0] + 8} ${shipped[1] - 54} C ${shipped[0] + 18} ${shipped[1] - 38}, ${shipped[0] + 10} ${shipped[1] - 22}, ${shipped[0] + 3} ${shipped[1] - 9}`}
        delay={1.7}
      />

      {/* You are here */}
      <circle
        cx={now[0]}
        cy={now[1]}
        r={5}
        fill={RED}
        className="fade"
        style={{ animationDelay: "1.9s" }}
      />
      <circle cx={now[0]} cy={now[1]} r={5} fill={RED} className="pulse-ring" />
      <Note x={now[0] - 108} y={now[1] - 54} color={RED} size={29} rotate={-6} delay={1.9}>
        you are here
      </Note>
      <Arrow
        d={`M${now[0] - 30} ${now[1] - 50} C ${now[0] - 8} ${now[1] - 46}, ${now[0] - 2} ${now[1] - 30}, ${now[0] - 2} ${now[1] - 12}`}
        color={RED}
        delay={2}
      />
    </svg>
  );
}
