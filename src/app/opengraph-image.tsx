import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          backgroundColor: "#0A0A0A",
          color: "#F3F0EA",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 64px",
          border: "1px solid rgba(243, 240, 234, 0.16)",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "1px solid rgba(243, 240, 234, 0.16)",
            paddingBottom: "20px",
            fontSize: "20px",
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "rgba(243, 240, 234, 0.64)",
          }}
        >
          <span>THEORBIT // SOFTWARE ECOSYSTEM</span>
          <span>THEORBIT.IN</span>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontSize: "96px",
            fontWeight: 800,
            lineHeight: 0.92,
            letterSpacing: "-0.04em",
            textTransform: "uppercase",
          }}
        >
          <span>CONNECT</span>
          <span>NOISE</span>
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <span>TO CAUSE.</span>
            <svg width="68" height="68" viewBox="0 0 16 16" fill="none">
              <path
                d="M8 1L15 8L8 15L1 8L8 1Z"
                fill="#FF3B1D"
              />
              <rect x="7" y="4" width="2" height="5" fill="#0A0A0A" />
              <rect x="7" y="10.3" width="2" height="1.8" fill="#0A0A0A" />
            </svg>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(243, 240, 234, 0.16)",
            paddingTop: "20px",
            fontSize: "22px",
            color: "rgba(243, 240, 234, 0.64)",
          }}
        >
          <span>Your tools, your machine, a human in control.</span>
          <span style={{ color: "#FF3B1D" }}>
            ORBIT FINDS / RUSHES / ORBITDECK (UPCOMING) / BOT PROTECTION
          </span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
