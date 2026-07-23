import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site-config";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #17171a 0%, #0c0c0d 60%, #050506 100%)",
          color: "#f3f2ef",
        }}
      >
        <div
          style={{
            fontSize: 30,
            letterSpacing: 10,
            color: "#c9a75e",
            marginBottom: 28,
          }}
        >
          SILVER GUIDE
        </div>
        <div style={{ fontSize: 54, fontFamily: "Georgia, serif", textAlign: "center", maxWidth: 900, display: "flex" }}>
          Premium Men&apos;s Accessories
        </div>
        <div style={{ fontSize: 22, color: "#9a9a96", marginTop: 24, display: "flex" }}>
          {siteConfig.url.replace("https://", "")}
        </div>
      </div>
    ),
    { ...size },
  );
}
