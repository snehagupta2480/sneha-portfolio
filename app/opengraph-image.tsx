import { ImageResponse } from "next/og";
import { profile, roles } from "@/lib/content";

export const alt = `${profile.name}, portfolio`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** The preview picture shown when the site is shared on LinkedIn or WhatsApp. */
export default function Image() {
  const stop = { width: 44, height: 44, borderRadius: 22, background: "#fff", border: "9px solid #14213d" };
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#fff", color: "#14213d", padding: 80 }}>
        <div style={{ fontSize: 40 }}>{profile.name}</div>
        <div style={{ fontSize: 84, lineHeight: 1.05, letterSpacing: -3, maxWidth: 900 }}>{roles.software.headline}</div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", position: "relative" }}>
          <div style={{ position: "absolute", left: 20, right: 20, top: 14, height: 16, background: "#1747d1" }} />
          {[0, 1, 2, 3].map((i) => <div key={i} style={stop} />)}
        </div>
      </div>
    ),
    size,
  );
}
