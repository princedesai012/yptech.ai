import { ImageResponse } from "next/og";

export const alt = "YPTECH.AI — Innovate. Automate. Grow.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "linear-gradient(135deg, #05070D 0%, #0A1020 60%, #07142B 100%)",
          color: "#F5F8FF",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            fontSize: 22,
            letterSpacing: "0.25em",
            color: "#00D4FF",
            marginBottom: 28,
          }}
        >
          YPTECH.AI
        </div>
        <div
          style={{
            fontSize: 64,
            fontWeight: 700,
            lineHeight: 1.08,
            letterSpacing: "-0.03em",
            marginBottom: 28,
          }}
        >
          We Don&apos;t Just Build Technology. We Engineer What&apos;s Next.
        </div>
        <div
          style={{
            fontSize: 26,
            color: "#929CAF",
            letterSpacing: "0.18em",
          }}
        >
          INNOVATE • AUTOMATE • GROW
        </div>
      </div>
    ),
    { ...size }
  );
}
