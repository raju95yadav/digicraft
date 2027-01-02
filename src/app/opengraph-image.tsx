import { ImageResponse } from "next/og";
import { SITE_CONFIG } from "@/utils/constants";

export const alt = `${SITE_CONFIG.name} — ${SITE_CONFIG.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#070B14",
          backgroundImage:
            "radial-gradient(circle at 20% 20%, rgba(34, 211, 238, 0.18), transparent 45%), radial-gradient(circle at 80% 80%, rgba(99, 102, 241, 0.22), transparent 50%)",
          padding: "72px",
          color: "#F8FAFC",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
          }}
        >
          <div
            style={{
              width: "48px",
              height: "48px",
              borderRadius: "12px",
              backgroundColor: "rgba(34, 211, 238, 0.15)",
              border: "2px solid rgba(34, 211, 238, 0.45)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "24px",
              fontWeight: 700,
              color: "#22D3EE",
            }}
          >
            DC
          </div>
          <span
            style={{
              fontSize: "28px",
              fontWeight: 700,
              letterSpacing: "-0.02em",
            }}
          >
            {SITE_CONFIG.name}
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "56px",
              fontWeight: 800,
              lineHeight: 1.1,
              letterSpacing: "-0.03em",
              maxWidth: "960px",
            }}
          >
            {SITE_CONFIG.tagline}
          </div>
          <div
            style={{
              fontSize: "24px",
              color: "#94A3B8",
              maxWidth: "880px",
              lineHeight: 1.4,
            }}
          >
            Web Platforms • Applied AI • Cloud &amp; DevOps • Design Systems
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontSize: "20px",
            color: "#22D3EE",
          }}
        >
          <span>www.digicraft.prime</span>
          <span style={{ color: "#64748B" }}>{SITE_CONFIG.location}</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
