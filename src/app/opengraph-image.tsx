import { ImageResponse } from "next/og";
import { site } from "@/data/site";

export const alt = `${site.name} — ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const PAPER = "#f4f0e6";
const INK = "#1a1d29";
const RED = "#c8402a";
const GRID = "rgba(52,98,150,0.12)";

/** Social sharing card, generated at build time: a page from the lab notebook. */
export default function OpengraphImage() {
  const cols = Array.from({ length: 43 }, (_, i) => i * 28);
  const rows = Array.from({ length: 23 }, (_, i) => i * 28);
  const curve = Array.from({ length: 61 }, (_, i) => {
    const v = i / 60;
    const loss = 0.86 * Math.exp(-3.3 * v) + 0.11;
    return `${i === 0 ? "M" : "L"}${(40 + v * 380).toFixed(1)} ${(300 - loss * 260).toFixed(1)}`;
  }).join(" ");

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        position: "relative",
        background: PAPER,
        color: INK,
      }}
    >
      <svg width="1200" height="630" style={{ position: "absolute", left: 0, top: 0 }}>
        {cols.map((x) => (
          <line key={`c${x}`} x1={x} x2={x} y1={0} y2={630} stroke={GRID} strokeWidth={1} />
        ))}
        {rows.map((y) => (
          <line key={`r${y}`} x1={0} x2={1200} y1={y} y2={y} stroke={GRID} strokeWidth={1} />
        ))}
        <line x1={96} x2={96} y1={0} y2={630} stroke={RED} strokeOpacity={0.55} strokeWidth={1.5} />
        <line
          x1={102}
          x2={102}
          y1={0}
          y2={630}
          stroke={RED}
          strokeOpacity={0.55}
          strokeWidth={1.5}
        />
      </svg>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: "100%",
          padding: "56px 64px 56px 140px",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 22,
            letterSpacing: 2,
            textTransform: "uppercase",
            color: "#66676d",
            borderBottom: `2px solid ${INK}`,
            paddingBottom: 16,
          }}
        >
          <span>Lab notebook · vol. 01</span>
          <span>{site.location}</span>
        </div>

        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between" }}>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                fontSize: 128,
                fontWeight: 800,
                lineHeight: 0.92,
                letterSpacing: -6,
              }}
            >
              <span>Aditya</span>
              <span>
                Choudhary<span style={{ color: RED }}>.</span>
              </span>
            </div>
            <div style={{ display: "flex", marginTop: 32, fontSize: 32, color: "#474a55" }}>
              {site.role}
            </div>
          </div>

          <svg width="440" height="320" viewBox="0 0 440 320">
            <path d="M40 20 V300 H430" fill="none" stroke={INK} strokeWidth={3} />
            <path d={curve} fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />
            <circle cx={420} cy={300 - (0.86 * Math.exp(-3.3) + 0.11) * 260} r={10} fill={RED} />
          </svg>
        </div>
      </div>
    </div>,
    size,
  );
}
