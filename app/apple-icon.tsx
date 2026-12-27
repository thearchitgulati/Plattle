import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

// Square on purpose: iOS rounds the corners itself.
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#1d2a6d" }}>
        <svg width="132" height="132" viewBox="0 0 32 32">
          <path d="M8 6h16v20l-2.7-2-2.6 2-2.7-2-2.7 2-2.6-2L8 26z" fill="#ffffff" />
          <path d="M12 12h8M12 17h8" stroke="#1d2a6d" strokeWidth="2" />
        </svg>
      </div>
    ),
    size,
  );
}
