import { ImageResponse } from "next/og";
import { site } from "@/data/site";

export const alt = `${site.name} — ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Social sharing card, generated at build time. */
export default function OpengraphImage() {
  const rings = Array.from({ length: 9 }, (_, i) => 60 + i * 42);
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "#0c0c0c",
        color: "#ecebe6",
        padding: "64px 72px",
        position: "relative",
      }}
    >
      <svg
        width="760"
        height="760"
        viewBox="0 0 760 760"
        style={{ position: "absolute", right: -170, top: -110 }}
      >
        {rings.map((r, i) => (
          <ellipse
            key={r}
            cx={380 - i * 3}
            cy={380 - i * 2}
            rx={r * (1 + (i % 3) * 0.04)}
            ry={r * 0.9}
            fill="none"
            stroke="#ecebe6"
            strokeOpacity={i % 4 === 0 ? 0.32 : 0.14}
            strokeWidth={1.2}
          />
        ))}
        <circle cx={380} cy={380} r={5} fill="#ecebe6" />
      </svg>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          fontSize: 22,
          letterSpacing: 2,
          textTransform: "uppercase",
          color: "#8f8e89",
        }}
      >
        <span>Portfolio</span>
        <span>{site.location}</span>
      </div>

      <div style={{ display: "flex", flexDirection: "column" }}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontSize: 148,
            fontWeight: 700,
            lineHeight: 0.9,
            letterSpacing: -7,
            textTransform: "uppercase",
          }}
        >
          <span>Aditya</span>
          <span style={{ color: "#c4c3bd" }}>Choudhary</span>
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 36,
            paddingTop: 28,
            borderTop: "1px solid rgba(255,255,255,0.18)",
            fontSize: 34,
            color: "#c4c3bd",
          }}
        >
          {site.role}
        </div>
      </div>
    </div>,
    size,
  );
}
