import { ImageResponse } from "next/og";
import { site } from "@/data/site";

// The picture shown when the site is shared (WhatsApp, LinkedIn, X, Slack...). 1200 x 630, flat, three colours.
export const alt = `${site.name} - ${site.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", background: "#000000", color: "#e2e8f0", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "72px 80px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div style={{ width: 28, height: 28, background: "#8b5cf6" }} />
          <div style={{ fontSize: 30, letterSpacing: 4, textTransform: "uppercase" }}>{site.title}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 112, fontWeight: 800, lineHeight: 1.0, letterSpacing: -2 }}>{site.name}</div>
          <div style={{ fontSize: 38, marginTop: 28, maxWidth: 940, lineHeight: 1.3 }}>{site.tagline}</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 28 }}>
          <div style={{ color: "#8b5cf6" }}>{site.url.replace("https://", "")}</div>
          <div style={{ width: 160, height: 6, background: "#8b5cf6" }} />
        </div>
      </div>
    ),
    size
  );
}
