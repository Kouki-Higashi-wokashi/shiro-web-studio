"use client";

export default function マーキー({ dark = false }: { dark?: boolean }) {
  const text = "SHIRO WEB STUDIO ✦ 正直なWeb制作 ✦ 成果連動 ✦ 透明性 ✦ 品質 ✦ ";
  const repeated = text.repeat(6);

  return (
    <div style={{
      overflow: "hidden",
      padding: "20px 0",
      background: dark ? "#0a0a0a" : "#f0f0f0",
      borderTop: `1px solid ${dark ? "#1a1a1a" : "#e0e0e0"}`,
      borderBottom: `1px solid ${dark ? "#1a1a1a" : "#e0e0e0"}`,
    }}>
      <div style={{
        display: "flex",
        whiteSpace: "nowrap",
        animation: "marquee 20s linear infinite",
      }}>
        <span style={{
          fontSize: "clamp(12px, 1.2vw, 15px)",
          fontWeight: 500,
          letterSpacing: "0.15em",
          color: dark ? "rgba(255,255,255,0.25)" : "rgba(0,0,0,0.3)",
        }}>
          {repeated}
        </span>
      </div>
      <style>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}
