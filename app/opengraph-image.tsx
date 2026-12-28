import { ImageResponse } from "next/og";
import { site } from "@/data/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = site.title;

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, background: "#121412", color: "#F4F7F0" }}>
        <div style={{ fontSize: 34, color: "#C6F955" }}>Software developer · IT undergraduate</div>
        <div style={{ fontSize: 130, fontWeight: 700, lineHeight: 1.1 }}>{site.name.join(" ")}</div>
        <div style={{ fontSize: 34, color: "#A6AEA0" }}>University of Kelaniya</div>
      </div>
    ),
    size
  );
}
