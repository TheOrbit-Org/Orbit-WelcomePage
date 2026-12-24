import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};

export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#0A0A0A",
          borderRadius: "40px",
        }}
      >
        <svg width="132" height="132" viewBox="0 0 64 64" fill="none">
          <circle cx="32" cy="32" r="23" stroke="#F3F0EA" strokeWidth="2.8" />
          <ellipse cx="32" cy="32" rx="11" ry="23" stroke="#F3F0EA" strokeWidth="2.3" />
          <line x1="9" y1="32" x2="55" y2="32" stroke="#F3F0EA" strokeWidth="2.3" />
          <path d="M12.5 21C19 24.2 45 24.2 51.5 21" stroke="#F3F0EA" strokeWidth="2" />
          <path d="M12.5 43C19 39.8 45 39.8 51.5 43" stroke="#F3F0EA" strokeWidth="2" />
          <circle cx="45" cy="20" r="3.6" fill="#FF3B1D" />
        </svg>
      </div>
    ),
    { ...size }
  );
}
