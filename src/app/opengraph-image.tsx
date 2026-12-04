import { ImageResponse } from "next/og";

import { SITE_NAME, SITE_TAGLINE } from "@/lib/seo/site";

export const alt = `${SITE_NAME} — ${SITE_TAGLINE}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
  (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "64px 80px",
          background: "linear-gradient(145deg, #25211D 0%, #3d342c 42%, #735B26 100%)",
          color: "#F7F2E9",
        }}
      >
        <div
          style={{
            fontSize: 28,
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: "#C6A76A",
            marginBottom: 24,
          }}
        >
          Lahore · Pakistan
        </div>
        <div
          style={{
            fontSize: 72,
            fontWeight: 700,
            lineHeight: 1.05,
            marginBottom: 20,
          }}
        >
          {SITE_NAME}
        </div>
        <div style={{ fontSize: 36, lineHeight: 1.3, maxWidth: 900, opacity: 0.92 }}>
          {SITE_TAGLINE}
        </div>
      </div>
    ),
    { ...size },
  );
}