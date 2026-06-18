import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site";

export const runtime = "nodejs";
export const alt = `${siteConfig.name} — ${siteConfig.shortRole}`;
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
          justifyContent: "space-between",
          background:
            "linear-gradient(135deg, #0a0f1e 0%, #111827 55%, #1e1b4b 100%)",
          padding: "80px",
          fontFamily: "sans-serif",
        }}
      >
        {/* Top brand row */}
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: 18,
              background: "#6366f1",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 40,
              fontWeight: 700,
              color: "white",
            }}
          >
            {"</>"}
          </div>
          <div style={{ display: "flex", fontSize: 34, color: "#cbd5e1" }}>
            DevxKamlesh
          </div>
        </div>

        {/* Main heading */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div
            style={{
              fontSize: 76,
              fontWeight: 800,
              color: "white",
              lineHeight: 1.05,
            }}
          >
            {siteConfig.name}
          </div>
          <div
            style={{
              fontSize: 52,
              fontWeight: 700,
              color: "#818cf8",
            }}
          >
            {siteConfig.shortRole}
          </div>
          <div style={{ fontSize: 30, color: "#94a3b8", marginTop: 8 }}>
            React · Next.js · TypeScript · Node.js · MongoDB
          </div>
        </div>

        {/* Footer row */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 28,
            color: "#64748b",
          }}
        >
          <div style={{ display: "flex" }}>{siteConfig.location}</div>
          <div style={{ display: "flex" }}>
            github.com/{siteConfig.githubUsername}
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
