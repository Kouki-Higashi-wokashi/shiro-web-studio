"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const 約束 = [
  { 番号: "01", タイトル: "品質", 説明: "使い勝手とセキュリティに妥協しない。遅い・壊れる・危ないサイトは絶対に作らない。" },
  { 番号: "02", タイトル: "透明性", 説明: "何をやったか、何の効果があったかを全て共有。ブラックボックスにしない。" },
  { 番号: "03", タイトル: "成果連動", 説明: "成果が出なければほぼ払わなくていい。あなたの利益が増えた分だけいただく。" },
];

export default function SHIROの約束() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef    = useRef<HTMLDivElement>(null);
  const cardsRef   = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 横線リビール
      gsap.from(lineRef.current, {
        scaleX: 0,
        transformOrigin: "left",
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: { trigger: lineRef.current, start: "top 85%" },
      });

      // カード入場
      cardsRef.current.forEach((card, i) => {
        gsap.from(card, {
          y: 60,
          opacity: 0,
          duration: 0.9,
          delay: i * 0.15,
          ease: "power3.out",
          scrollTrigger: { trigger: card, start: "top 88%" },
        });
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} style={{ padding: "120px clamp(24px, 8vw, 160px)", background: "#0a0a0a", color: "#fff" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <p style={{ fontSize: "11px", letterSpacing: "0.3em", textTransform: "uppercase", color: "#555", marginBottom: "32px" }}>
          Promise
        </p>

        {/* 横線 */}
        <div
          ref={lineRef}
          style={{ height: "1px", background: "#2a2a2a", marginBottom: "40px" }}
        />

        <h2 style={{ fontSize: "clamp(40px, 6vw, 80px)", fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.1, marginBottom: "80px" }}>
          SHIROは、<br />3つのことを約束します。
        </h2>

        <div style={{ display: "flex", flexDirection: "column" }}>
          {約束.map((item, i) => (
            <div
              key={i}
              ref={(el) => { if (el) cardsRef.current[i] = el; }}
              style={{
                position: "relative",
                borderBottom: "1px solid #1f1f1f",
                padding: "56px 0",
                overflow: "hidden",
                transition: "border-color 0.3s",
              }}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = "#555"; }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = "#1f1f1f"; }}
            >
              {/* 大きい番号（背景）*/}
              <span style={{
                position: "absolute",
                right: "0",
                top: "50%",
                transform: "translateY(-50%)",
                fontSize: "clamp(80px, 12vw, 160px)",
                fontWeight: 800,
                color: "#1a1a1a",
                letterSpacing: "-0.05em",
                lineHeight: 1,
                userSelect: "none",
                pointerEvents: "none",
              }}>
                {item.番号}
              </span>

              {/* コンテンツ（前面）*/}
              <div style={{ position: "relative", zIndex: 1, maxWidth: "600px" }}>
                <h3 style={{ fontSize: "clamp(28px, 3vw, 42px)", fontWeight: 700, marginBottom: "20px", letterSpacing: "-0.02em" }}>
                  {item.タイトル}
                </h3>
                <p style={{ fontSize: "16px", color: "#888", lineHeight: 1.8 }}>
                  {item.説明}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
