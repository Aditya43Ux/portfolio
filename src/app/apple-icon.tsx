import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** Home-screen icon for iOS: the same plotted-curve mark as the favicon. */
export default function AppleIcon() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#f4f0e6",
      }}
    >
      <svg width="150" height="150" viewBox="0 0 64 64">
        <path
          d="M12 9v43h45"
          fill="none"
          stroke="#1a1d29"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M17 14c5 20 13 27 34 30"
          fill="none"
          stroke="#1a1d29"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <circle cx="51" cy="44" r="5" fill="#c8402a" />
      </svg>
    </div>,
    size,
  );
}
