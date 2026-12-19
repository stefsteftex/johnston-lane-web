import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

// The picture shown when a link to the site is texted or shared: the light Johnston Lane card.
export const alt = "Johnston Lane. Your portal for private residential rentals.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const font = (weight: 400 | 500) => readFile(join(process.cwd(), `node_modules/@fontsource/cormorant-garamond/files/cormorant-garamond-latin-${weight}-normal.woff`));

export default async function Image() {
  const [regular, medium] = await Promise.all([font(400), font(500)]);
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", background: "#f4efe6", color: "#1c1b18", fontFamily: "Cormorant" }}>
        <div style={{ display: "flex", alignItems: "center", fontSize: 168, fontWeight: 500, lineHeight: 1 }}>
          J<div style={{ width: 5, height: 190, margin: "0 46px", background: "linear-gradient(180deg,#7a5c2e,#cdb07a 40%,#9c7a45 65%,#e2cc9b)" }} />L
        </div>
        <div style={{ marginTop: 48, fontSize: 46, fontWeight: 500, letterSpacing: 18, textTransform: "uppercase" }}>Johnston Lane</div>
        <div style={{ marginTop: 22, fontSize: 34, fontWeight: 400, color: "#5d5f4a" }}>Your portal for private residential rentals</div>
      </div>
    ),
    { ...size, fonts: [{ name: "Cormorant", data: regular, weight: 400, style: "normal" }, { name: "Cormorant", data: medium, weight: 500, style: "normal" }] },
  );
}
