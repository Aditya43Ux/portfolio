import type { ProjectVisual } from "@/data/projects";

/**
 * Hand-built, pen-on-paper SVG illustrations for each project. They are
 * schematic diagrams of what each system does — not screenshots and not data.
 */

const W = 600;
const H = 440;
const INK = "currentColor";
const RED = "var(--color-accent)";
const PAPER = "var(--color-card)";
const mono = { fontFamily: "var(--font-mono)" } as const;

function Label({
  x,
  y,
  children,
  anchor = "start",
  opacity = 0.55,
  size = 10,
}: {
  x: number;
  y: number;
  children: React.ReactNode;
  anchor?: "start" | "middle" | "end";
  opacity?: number;
  size?: number;
}) {
  return (
    <text
      x={x}
      y={y}
      fill={INK}
      fillOpacity={opacity}
      fontSize={size}
      textAnchor={anchor}
      style={mono}
      letterSpacing="0.06em"
    >
      {children}
    </text>
  );
}

/* ---------- 01 · ChemFlow CRM: pipeline board ---------- */
function PipelineVisual() {
  const stages = [
    { name: "LEAD", cards: 4 },
    { name: "QUALIFIED", cards: 3 },
    { name: "QUOTATION", cards: 3 },
    { name: "ORDER", cards: 2 },
    { name: "INVOICE", cards: 2 },
  ];
  const colW = 100;
  const gap = 12;
  const left = (W - (stages.length * colW + (stages.length - 1) * gap)) / 2;
  return (
    <>
      <defs>
        <marker
          id="pipeline-arrow"
          viewBox="0 0 6 6"
          refX="5"
          refY="3"
          markerWidth="6"
          markerHeight="6"
          orient="auto"
        >
          <path d="M0 0 L6 3 L0 6" fill="none" stroke={INK} strokeOpacity="0.6" />
        </marker>
      </defs>
      <Label x={left} y={48} opacity={0.9} size={11}>
        PIPELINE
      </Label>
      <Label x={W - left} y={48} anchor="end">
        5 ROLES · 6 RULES
      </Label>
      <line x1={left} x2={W - left} y1={62} y2={62} stroke={INK} strokeOpacity={0.15} />
      {stages.map((stage, s) => {
        const x = left + s * (colW + gap);
        return (
          <g key={stage.name}>
            <Label x={x} y={86} opacity={0.7} size={9}>
              {stage.name}
            </Label>
            {Array.from({ length: stage.cards }, (_, c) => {
              const y = 100 + c * 50;
              const highlight = s === 2 && c === 0;
              return (
                <g key={c}>
                  <rect
                    x={x}
                    y={y}
                    width={colW}
                    height={40}
                    rx={3}
                    fill={highlight ? RED : INK}
                    fillOpacity={highlight ? 0.95 : 0.04}
                    stroke={INK}
                    strokeOpacity={highlight ? 0 : 0.18}
                  />
                  <rect
                    x={x + 10}
                    y={y + 11}
                    width={colW * (0.62 - c * 0.08)}
                    height={5}
                    rx={2.5}
                    fill={highlight ? PAPER : INK}
                    fillOpacity={highlight ? 0.85 : 0.45}
                  />
                  <rect
                    x={x + 10}
                    y={y + 23}
                    width={colW * 0.35}
                    height={4}
                    rx={2}
                    fill={highlight ? PAPER : INK}
                    fillOpacity={highlight ? 0.5 : 0.2}
                  />
                </g>
              );
            })}
            {s < stages.length - 1 && (
              <path
                d={`M${x + colW + 2} 120 h${gap - 4}`}
                stroke={INK}
                strokeOpacity={0.35}
                markerEnd="url(#pipeline-arrow)"
              />
            )}
          </g>
        );
      })}
      {/* Forecast strip */}
      <line x1={left} x2={W - left} y1={322} y2={322} stroke={INK} strokeOpacity={0.15} />
      <Label x={left} y={346} opacity={0.7} size={9}>
        FORECAST · 30 / 60 / 90 DAYS
      </Label>
      {[0, 1, 2].map((i) => {
        const h = 22 + i * 14;
        const x = left + i * 46;
        return (
          <g key={i}>
            <rect
              x={x}
              y={398 - h}
              width={30}
              height={h}
              fill={INK}
              fillOpacity={0.18 + i * 0.12}
            />
            <line
              x1={x + 15}
              x2={x + 15}
              y1={398 - h - 10}
              y2={398 - h + 6}
              stroke={INK}
              strokeOpacity={0.6}
            />
          </g>
        );
      })}
      <Label x={W - left} y={346} anchor="end" opacity={0.7} size={9}>
        REORDER WINDOWS
      </Label>
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <circle
          key={i}
          cx={W - left - 6 - i * 26}
          cy={384}
          r={i === 2 ? 6 : 3}
          fill={i === 2 ? RED : INK}
          fillOpacity={i === 2 ? 0.9 : 0.3}
        />
      ))}
      <line
        x1={W - left - 6}
        x2={W - left - 162}
        y1={384}
        y2={384}
        stroke={INK}
        strokeOpacity={0.2}
      />
    </>
  );
}

/* ---------- 02 · Rain forecasting: probability grid ---------- */
function GridVisual() {
  const cols = 18;
  const rows = 11;
  const cell = 26;
  const left = (W - cols * cell) / 2;
  const top = 58;
  const blobs = [
    { x: 4.5, y: 3.5, s: 3.2, a: 1 },
    { x: 12.5, y: 7.2, s: 2.6, a: 0.85 },
    { x: 14, y: 2, s: 2, a: 0.5 },
  ];
  const value = (c: number, r: number) =>
    Math.min(
      1,
      blobs.reduce(
        (sum, b) => sum + b.a * Math.exp(-((c - b.x) ** 2 + (r - b.y) ** 2) / (2 * b.s ** 2)),
        0,
      ),
    );
  const buckets = [0.04, 0.14, 0.28, 0.46, 0.68, 0.92];
  const bucket = (v: number) => buckets[Math.min(5, Math.floor(v * 6))];
  return (
    <>
      <Label x={left} y={40} opacity={0.9} size={11}>
        CHANCE OF RAIN · DAY 3
      </Label>
      <Label x={W - left} y={40} anchor="end">
        ~25 KM GRID
      </Label>
      {Array.from({ length: rows }, (_, r) =>
        Array.from({ length: cols }, (_, c) => (
          <rect
            key={`${r}-${c}`}
            x={left + c * cell + 1}
            y={top + r * cell + 1}
            width={cell - 2}
            height={cell - 2}
            fill={INK}
            fillOpacity={bucket(value(c, r))}
          />
        )),
      )}
      {/* Selected square */}
      <rect
        x={left + 12 * cell - 2}
        y={top + 7 * cell - 2}
        width={cell + 4}
        height={cell + 4}
        fill="none"
        stroke={RED}
        strokeWidth={2}
      />
      <line
        x1={left + 12.5 * cell}
        x2={left + 12.5 * cell}
        y1={top + 7 * cell - 2}
        y2={top - 4}
        stroke={INK}
        strokeOpacity={0.35}
        strokeDasharray="2 3"
      />
      {/* Legend */}
      {["<10", "10", "20", "30", "50", "70+"].map((label, i) => (
        <g key={label}>
          <rect
            x={left + i * 52}
            y={top + rows * cell + 22}
            width={44}
            height={6}
            fill={INK}
            fillOpacity={buckets[i]}
          />
          <Label x={left + i * 52} y={top + rows * cell + 44} size={9}>
            {label}%
          </Label>
        </g>
      ))}
    </>
  );
}

/* ---------- 03 · Sales forecasting: history, forecast, interval ---------- */
function ForecastVisual() {
  const left = 52;
  const right = W - 40;
  const top = 96;
  const bottom = 334;
  const history = 24;
  const ahead = 12;
  const total = history + ahead;
  const xAt = (i: number) => left + (i / (total - 1)) * (right - left);
  const series = (i: number) =>
    0.42 + i * 0.006 + 0.13 * Math.sin((i / 12) * Math.PI * 2 - 1.2) + (i % 12 === 10 ? 0.12 : 0);
  const yAt = (v: number) => bottom - v * (bottom - top);
  const hist = Array.from(
    { length: history },
    (_, i) =>
      `${i === 0 ? "M" : "L"}${xAt(i).toFixed(1)} ${yAt(series(i) + 0.04 * Math.sin(i * 2.3)).toFixed(1)}`,
  ).join("");
  const fc = Array.from({ length: ahead + 1 }, (_, k) => {
    const i = history - 1 + k;
    return `${k === 0 ? "M" : "L"}${xAt(i).toFixed(1)} ${yAt(series(i)).toFixed(1)}`;
  }).join("");
  const upper = Array.from({ length: ahead + 1 }, (_, k) => {
    const i = history - 1 + k;
    return `${xAt(i).toFixed(1)},${yAt(series(i) + 0.02 + k * 0.011).toFixed(1)}`;
  });
  const lower = Array.from({ length: ahead + 1 }, (_, k) => {
    const i = history - 1 + k;
    return `${xAt(i).toFixed(1)},${yAt(series(i) - 0.02 - k * 0.011).toFixed(1)}`;
  }).reverse();
  const split = xAt(history - 1);
  return (
    <>
      <Label x={left} y={40} opacity={0.9} size={11}>
        MONTHLY DEMAND
      </Label>
      <Label x={right} y={40} anchor="end">
        RIDGE + GRADIENT BOOSTING
      </Label>
      {[0, 1, 2, 3, 4].map((i) => (
        <line
          key={i}
          x1={left}
          x2={right}
          y1={top + i * ((bottom - top) / 4)}
          y2={top + i * ((bottom - top) / 4)}
          stroke={INK}
          strokeOpacity={0.08}
        />
      ))}
      <rect
        x={split}
        y={top}
        width={right - split}
        height={bottom - top}
        fill={INK}
        fillOpacity={0.03}
      />
      <polygon points={[...upper, ...lower].join(" ")} fill={INK} fillOpacity={0.14} />
      <path d={hist} stroke={INK} strokeOpacity={0.85} strokeWidth={1.6} fill="none" />
      <path d={fc} stroke={RED} strokeWidth={1.8} strokeDasharray="5 5" fill="none" />
      {Array.from({ length: history }, (_, i) => (
        <circle
          key={i}
          cx={xAt(i)}
          cy={yAt(series(i) + 0.04 * Math.sin(i * 2.3))}
          r={1.8}
          fill={INK}
          fillOpacity={0.7}
        />
      ))}
      <line x1={split} x2={split} y1={top - 10} y2={bottom} stroke={INK} strokeOpacity={0.5} />
      <Label x={split - 8} y={top - 16} anchor="end" size={9}>
        HISTORY
      </Label>
      <Label x={split + 8} y={top - 16} size={9} opacity={0.85}>
        FORECAST →
      </Label>
      <line x1={left} x2={right} y1={bottom} y2={bottom} stroke={INK} strokeOpacity={0.3} />
      {Array.from({ length: total }, (_, i) => (
        <line
          key={i}
          x1={xAt(i)}
          x2={xAt(i)}
          y1={bottom}
          y2={bottom + (i % 12 === 0 ? 8 : 4)}
          stroke={INK}
          strokeOpacity={0.3}
        />
      ))}
      <Label x={left} y={bottom + 50} size={9}>
        3 · 6 · 12-MONTH HORIZONS
      </Label>
      <Label x={right} y={bottom + 50} anchor="end" size={9}>
        SAFETY STOCK · REORDER POINT
      </Label>
      <rect
        x={left}
        y={bottom + 64}
        width={right - left}
        height={6}
        fill={INK}
        fillOpacity={0.08}
      />
      <rect
        x={left}
        y={bottom + 64}
        width={(right - left) * 0.58}
        height={6}
        fill={INK}
        fillOpacity={0.5}
      />
      <line
        x1={left + (right - left) * 0.42}
        x2={left + (right - left) * 0.42}
        y1={bottom + 58}
        y2={bottom + 76}
        stroke={INK}
      />
    </>
  );
}

/* ---------- 04 · AI News: three models behind one API ---------- */
function NetworkVisual() {
  const models = [
    { name: "TextCNN", out: "TOPIC", detail: "World · Sports · Business · Sci/Tech", y: 110 },
    { name: "BiLSTM", out: "SENTIMENT", detail: "Positive · Negative", y: 220 },
    { name: "LSTM", out: "VOLUME", detail: "7-day outlook", y: 330 },
  ];
  return (
    <>
      <Label x={40} y={40} opacity={0.9} size={11}>
        INFERENCE
      </Label>
      <Label x={W - 40} y={40} anchor="end">
        FASTAPI · REACT
      </Label>
      {/* Input */}
      <rect
        x={40}
        y={190}
        width={96}
        height={60}
        rx={3}
        fill="none"
        stroke={INK}
        strokeOpacity={0.4}
      />
      {[0, 1, 2].map((i) => (
        <rect
          key={i}
          x={52}
          y={204 + i * 12}
          width={72 - i * 16}
          height={4}
          rx={2}
          fill={INK}
          fillOpacity={0.45}
        />
      ))}
      <Label x={88} y={272} anchor="middle" size={9}>
        ARTICLES
      </Label>
      {models.map((model) => (
        <g key={model.name}>
          <path
            d={`M136 220 C 180 220, 180 ${model.y}, 214 ${model.y}`}
            stroke={INK}
            strokeOpacity={0.35}
            fill="none"
          />
          <rect
            x={214}
            y={model.y - 24}
            width={118}
            height={48}
            rx={24}
            fill={model.name === "TextCNN" ? RED : INK}
            fillOpacity={model.name === "TextCNN" ? 0.95 : 0.05}
            stroke={INK}
            strokeOpacity={0.35}
          />
          <text
            x={273}
            y={model.y + 4}
            textAnchor="middle"
            fontSize={13}
            fill={model.name === "TextCNN" ? PAPER : INK}
            style={mono}
          >
            {model.name}
          </text>
          <line
            x1={332}
            x2={372}
            y1={model.y}
            y2={model.y}
            stroke={INK}
            strokeOpacity={0.35}
            strokeDasharray="3 3"
          />
          <Label x={380} y={model.y - 4} opacity={0.9}>
            {model.out}
          </Label>
          <Label x={380} y={model.y + 13} size={9} opacity={0.5}>
            {model.detail}
          </Label>
        </g>
      ))}
      <line x1={40} x2={W - 40} y1={392} y2={392} stroke={INK} strokeOpacity={0.15} />
      <Label x={40} y={414} size={9}>
        /predict · /forecast · /dashboard
      </Label>
      <Label x={W - 40} y={414} anchor="end" size={9}>
        /health · /readyz
      </Label>
    </>
  );
}

const visuals: Record<ProjectVisual, () => React.ReactElement> = {
  pipeline: PipelineVisual,
  grid: GridVisual,
  forecast: ForecastVisual,
  network: NetworkVisual,
};

export function ProjectVisualArt({ visual, title }: { visual: ProjectVisual; title: string }) {
  const Visual = visuals[visual];
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={title}
      className="h-auto w-full text-ink"
      fill="none"
    >
      <Visual />
    </svg>
  );
}
