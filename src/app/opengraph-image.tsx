import { ImageResponse } from "next/og";
import { site } from "@/content/site";

// Text only: matte black with the orange accent. ImageResponse can't read CSS variables, so the
// two colours are inlined; keep them in step with --ae-black and --ae-accent in theme.css.
export const alt = "AegisZ — Defend What Matters.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "#0a0a0b",
          color: "#f4f4f5",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 44, fontWeight: 700, letterSpacing: 8, color: "#ff5100" }}>
          AEGISZ
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 104, fontWeight: 700, lineHeight: 1.05 }}>Defend What Matters.</div>
          <div style={{ display: "flex", marginTop: 32, fontSize: 30, lineHeight: 1.35, maxWidth: 940, color: "#a1a1aa" }}>
            {site.tagline}
          </div>
        </div>
      </div>
    ),
    size,
  );
}
