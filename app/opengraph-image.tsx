import { ImageResponse } from "next/og";

export const alt = "Midpoint: Your system says they’re compliant. Are they?";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Brand tokens as hex (the OG renderer can't read CSS variables).
const BG = "#1e2c25";
const FG = "#faf7ed";
const MUTED = "#d7d9ce";
const SAGE = "#c7d2ae";
const ACCENT = "#c9ff64";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: BG,
          color: FG,
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: 12,
              background: ACCENT,
            }}
          />
          <div style={{ fontSize: 40, fontWeight: 700, letterSpacing: -1 }}>Midpoint</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: 76,
              fontWeight: 700,
              lineHeight: 1.05,
              letterSpacing: -2,
            }}
          >
            <div style={{ display: "flex" }}>Your system says they’re compliant.</div>
            <div style={{ display: "flex", color: SAGE }}>Are they?</div>
          </div>
          <div style={{ fontSize: 30, color: MUTED, maxWidth: 900 }}>
            Managed insurance compliance for general contractors
          </div>
        </div>
        <div style={{ fontSize: 26, color: MUTED }}>midpointverified.com</div>
      </div>
    ),
    size
  );
}
