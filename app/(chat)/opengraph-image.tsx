import { ImageResponse } from "next/og";
import { APP_NAME, BRAND_ACCENT, BRAND_SURFACE_DARK } from "@/lib/brand";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `${APP_NAME} — Assistente interno Ficep S.p.A.`;

export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "0 96px",
        background: BRAND_SURFACE_DARK,
        color: "white",
        fontFamily: "sans-serif",
      }}
    >
      <div
        style={{
          width: 72,
          height: 8,
          borderRadius: 4,
          background: BRAND_ACCENT,
          marginBottom: 48,
        }}
      />
      <div style={{ fontSize: 104, fontWeight: 700, letterSpacing: -3 }}>
        {APP_NAME}
      </div>
      <div style={{ fontSize: 40, opacity: 0.6, marginTop: 16 }}>
        Assistente interno Ficep S.p.A.
      </div>
    </div>,
    size
  );
}
