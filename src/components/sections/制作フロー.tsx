"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const ステップ = [
  { 番号: "01", タイトル: "LINEで無料相談", 詳細: "15〜30分。費用・納期・内容、何でも聞いてください。" },
  { 番号: "02", タイトル: "サイト設計・提案", 詳細: "ターゲットと目的から逆算して設計します。" },
  { 番号: "03", タイトル: "制作", 詳細: "品質基準を守りながら、2〜3週間で納品。" },
  { 番号: "04", タイトル: "計測ツール設置", 詳細: "GA4・GTMを設置。クライアント用ダッシュボードを共有。" },
  { 番号: "05", タイトル: "成果連動へ移行", 詳細: "数字を見ながら成果フィープランへ。" },
];

export default function 制作フロー() {
  const sectionRef  = useRef<HTMLElement>(null);
  const lineRef     = useRef<HTMLDivElement>(null);
  const stepsRef    = useRef<HTMLDivElement[]>([]);
  const dotsRef     = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 縦ライン伸長
      gsap.from(lineRef.current, {
        scaleY: 0,
        transformOrigin: "top",
        duration: 1.5,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
        },
      });

      // ドット出現（ライン伸長と連動）
      dotsRef.current.forEach((dot, i) => {
        gsap.from(dot, {
          scale: 0,
          opacity: 0,
          duration: 0.4,
          ease: "back.out(2)",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
          },
          delay: 0.2 + i * 0.28,
        });
      });

      // ステップテキスト（ドットの後にフェードイン）
      stepsRef.current.forEach((step, i) => {
        gsap.from(step, {
          x: 20,
          opacity: 0,
          duration: 0.6,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
          },
          delay: 0.35 + i * 0.28,
        });
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} style={{ padding: "120px clamp(24px, 8vw, 160px)", background: "#f9f9f9" }}>
      <div style={{ maxWidth: "900px", margin: "0 auto" }}>
        <p style={{ fontSize: "11px", letterSpacing: "0.3em", textTransform: "uppercase", color: "#999", marginBottom: "32px" }}>
          Flow
        </p>
        <h2 style={{ fontSize: "clamp(40px, 6vw, 80px)", fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.1, marginBottom: "80px" }}>
          依頼から納品まで
        </h2>

        {/* タイムラインレイアウト */}
        <div style={{ position: "relative", paddingLeft: "40px" }}>
          {/* 縦ライン */}
          <div
            ref={lineRef}
            style={{
              position: "absolute",
              left: "7px",
              top: "8px",
              width: "1px",
              height: "calc(100% - 16px)",
              background: "#0a0a0a",
            }}
          />

          {ステップ.map((step, i) => (
            <div
              key={i}
              style={{
                position: "relative",
                paddingBottom: i < ステップ.length - 1 ? "56px" : "0",
              }}
            >
              {/* ドット */}
              <div
                ref={(el) => { if (el) dotsRef.current[i] = el; }}
                style={{
                  position: "absolute",
                  left: "-33px",
                  top: "6px",
                  width: "8px",
                  height: "8px",
                  borderRadius: "50%",
                  background: "#f9f9f9",
                  border: "1.5px solid #0a0a0a",
                }}
              />

              {/* コンテンツ */}
              <div
                ref={(el) => { if (el) stepsRef.current[i] = el; }}
              >
                <span style={{ fontSize: "11px", fontFamily: "monospace", color: "#ccc", display: "block", marginBottom: "8px" }}>
                  {step.番号}
                </span>
                <h3 style={{ fontSize: "clamp(18px, 2vw, 24px)", fontWeight: 700, marginBottom: "8px", letterSpacing: "-0.01em" }}>
                  {step.タイトル}
                </h3>
                <p style={{ fontSize: "15px", color: "#888", lineHeight: 1.7 }}>{step.詳細}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
