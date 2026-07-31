"use client";

/**
 * 装飾マーキー（design-knowledge.md 6-7準拠）
 * 読めなくても損しない内容専用。本文・CTAは載せない。
 * hoverで停止・reduced-motionで停止（WCAG2.2.2）。装飾なので支援技術からは隠す。
 */
export default function マーキー({ dark = false }: { dark?: boolean }) {
  const text = "SHIRO WEB STUDIO ✦ 正直なWeb制作 ✦ 成果連動 ✦ 透明性 ✦ 品質 ✦ ";
  const repeated = text.repeat(6);

  return (
    <div
      aria-hidden="true"
      className={`marquee-band overflow-hidden py-5 border-y ${
        dark ? "bg-ink border-white/10" : "bg-hover-bg border-line"
      }`}
    >
      <div className="marquee-track flex whitespace-nowrap">
        <span
          className={`text-caption font-medium tracking-[0.15em] ${
            dark ? "text-white/25" : "text-ink/30"
          }`}
        >
          {repeated}
        </span>
      </div>
      <style>{`
        .marquee-track {
          animation: marquee 40s linear infinite;
        }
        .marquee-band:hover .marquee-track {
          animation-play-state: paused;
        }
        @media (prefers-reduced-motion: reduce) {
          .marquee-track { animation: none; }
        }
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}
