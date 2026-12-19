import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

// The site-wide share image in the brand look: Ivory, Ink and Brass, set in Cormorant.
export const alt = "Johnston Lane: private residential rentals on the Gulf Coast, in the Smoky Mountains and Broken Bow";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const font = (weight: number) => readFile(join(process.cwd(), `node_modules/@fontsource/cormorant-garamond/files/cormorant-garamond-latin-${weight}-normal.woff`));

export default async function Image() {
  const [light, medium] = await Promise.all([font(300), font(500)]);
  const brass = "#9C7A45";
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#F4EFE6", color: "#1C1B18", padding: "64px 80px", fontFamily: "Cormorant" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
          <div style={{ display: "flex", alignItems: "center", fontSize: 76, fontWeight: 500 }}>
            <span>J</span><span style={{ width: 4, height: 70, background: brass, margin: "0 14px" }} /><span>L</span>
          </div>
          <div style={{ fontSize: 34, fontWeight: 500, letterSpacing: 10, textTransform: "uppercase" }}>Johnston Lane</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 92, fontWeight: 300, lineHeight: 1.02 }}>Private residences,</div>
          <div style={{ fontSize: 92, fontWeight: 300, lineHeight: 1.02 }}>kept to one standard.</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ height: 2, background: `linear-gradient(90deg, ${brass}, #CDB07A 50%, ${brass})` }} />
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 22, fontSize: 30, fontWeight: 500, color: brass }}>
            <span>Gulf Coast · Smoky Mountains · Broken Bow</span>
            <span>johnstonlane.com</span>
          </div>
        </div>
      </div>
    ),
    { ...size, fonts: [{ name: "Cormorant", data: light, weight: 300, style: "normal" }, { name: "Cormorant", data: medium, weight: 500, style: "normal" }] },
  );
}
