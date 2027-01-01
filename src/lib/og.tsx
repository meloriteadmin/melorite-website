import { readFileSync } from "node:fs";
import path from "node:path";
import { ImageResponse } from "next/og";

const logo = `data:image/svg+xml;base64,${readFileSync(path.join(process.cwd(), "public/brand/melorite-logo.svg")).toString("base64")}`;

export const ogSize = { width: 1200, height: 630 };

/** Shared Open Graph card: brand mark, eyebrow, title, on the soft gradient used across the site. */
export function renderOg({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle: string }) {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, backgroundImage: "radial-gradient(circle at 88% 50%, rgba(66,150,208,0.95) 0%, rgba(92,160,214,0.5) 24%, rgba(92,160,214,0) 48%), linear-gradient(168deg, #e6e6e6 8%, #dfe5e4 36%, #a9e0d6 70%, #6fdcc9 100%)", color: "#131313", fontFamily: "sans-serif", position: "relative" }}>
        <div style={{ position: "absolute", left: 0, top: 188, width: 1200, height: 406, borderTop: "2px solid rgba(255,255,255,0.75)", borderBottom: "2px solid rgba(255,255,255,0.75)" }} />
        <div style={{ position: "absolute", left: 1082, top: 188, width: 2, height: 406, background: "rgba(255,255,255,0.75)" }} />
        <div style={{ display: "flex", alignSelf: "flex-start" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logo} width={272} height={52} alt="Melorite" />
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 22, letterSpacing: 4, textTransform: "uppercase", color: "#3a4256" }}>{eyebrow}</div>
          <div style={{ fontSize: title.length > 48 ? 60 : 76, fontWeight: 500, lineHeight: 1.05, letterSpacing: -2.5, maxWidth: 980 }}>{title}</div>
          <div style={{ fontSize: 28, color: "rgba(19,19,19,0.75)", maxWidth: 900, lineHeight: 1.35 }}>{subtitle}</div>
        </div>
      </div>
    ),
    ogSize,
  );
}
