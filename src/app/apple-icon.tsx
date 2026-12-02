import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** Home-screen icon for iOS: the same contour mark as the favicon. */
export default function AppleIcon() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#0c0c0c",
      }}
    >
      <svg width="140" height="140" viewBox="0 0 64 64">
        <circle
          cx="32"
          cy="32"
          r="23"
          fill="none"
          stroke="#ecebe6"
          strokeOpacity="0.35"
          strokeWidth="1.5"
        />
        <circle
          cx="32"
          cy="32"
          r="14"
          fill="none"
          stroke="#ecebe6"
          strokeOpacity="0.7"
          strokeWidth="1.5"
        />
        <circle cx="32" cy="32" r="4.5" fill="#ecebe6" />
      </svg>
    </div>,
    size,
  );
}
