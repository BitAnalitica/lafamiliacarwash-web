import { ImageResponse } from "next/og";
import { OG_BG } from "@/lib/og-bg";

export const alt = "Detailing La Familia · Detallado automotriz y carwash en Comas, Lima";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", background: "#0D0F12" }}>
        <img src={OG_BG} alt="" width={1200} height={630} style={{ position: "absolute", inset: 0, width: 1200, height: 630, objectFit: "cover" }} />
        <div style={{ position: "absolute", inset: 0, display: "flex", background: "linear-gradient(90deg, rgba(13,15,18,0.97) 0%, rgba(13,15,18,0.88) 52%, rgba(13,15,18,0.2) 100%)" }} />
        <div style={{ position: "relative", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, color: "#E5E9F0", width: 860 }}>
          <div style={{ display: "flex", fontSize: 28, color: "#E09F3E", letterSpacing: 5 }}>COMAS · LIMA</div>
          <div style={{ display: "flex", fontSize: 96, fontWeight: 800, marginTop: 18, lineHeight: 1.02 }}>Detailing La Familia</div>
          <div style={{ display: "flex", fontSize: 42, marginTop: 22, color: "rgba(229,233,240,0.92)" }}>Detallado automotriz y carwash</div>
          <div style={{ display: "flex", fontSize: 30, marginTop: 36, color: "#8F9BAA" }}>Todos los días · 9:00 a. m. – 10:00 p. m.</div>
        </div>
      </div>
    ),
    size,
  );
}
