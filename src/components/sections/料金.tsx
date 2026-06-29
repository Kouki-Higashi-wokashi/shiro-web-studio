"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function 料金() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".pricing-card", {
        y: 70,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: "power3.out",
        scrollTrigger: { trigger: containerRef.current, start: "top 80%" },
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} style={{ padding: "120px clamp(24px, 8vw, 160px)", background: "#ffffff" }}>
      <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
        <p style={{ fontSize: "11px", letterSpacing: "0.3em", textTransform: "uppercase", color: "#999", marginBottom: "32px" }}>
          Pricing
        </p>
        <h2 style={{ fontSize: "clamp(40px, 6vw, 80px)", fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.1, marginBottom: "24px" }}>
          まず、試してみてください。
        </h2>
        <p style={{ fontSize: "18px", color: "#888", marginBottom: "72px", lineHeight: 1.6 }}>
          他社は高額固定費＋成果の責任なし。SHIROは逆です。
        </p>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "16px" }}>
          <div className="pricing-card" style={{
            border: "1px solid #e5e5e5",
            padding: "56px 48px",
            borderRadius: "16px",
          }}>
            <span style={{ fontSize: "11px", letterSpacing: "0.2em", textTransform: "uppercase", color: "#999", display: "block", marginBottom: "32px" }}>
              お試しプラン（初月）
            </span>
            <div style={{ display: "flex", alignItems: "flex-end", gap: "8px", marginBottom: "24px" }}>
              <span style={{ fontSize: "clamp(56px, 7vw, 88px)", fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1 }}>2〜3</span>
              <span style={{ fontSize: "28px", fontWeight: 700, paddingBottom: "8px" }}>万円</span>
            </div>
            <p style={{ fontSize: "15px", color: "#888", lineHeight: 1.8 }}>
              高品質なWebサイトを超低価格で体験してください。まず成果を感じてもらうことが最優先です。
            </p>
          </div>

          <div className="pricing-card" style={{
            background: "#0a0a0a",
            color: "#fff",
            padding: "56px 48px",
            borderRadius: "16px",
          }}>
            <span style={{ fontSize: "11px", letterSpacing: "0.2em", textTransform: "uppercase", color: "#555", display: "block", marginBottom: "32px" }}>
              継続プラン（2ヶ月目〜）
            </span>
            <div style={{ display: "flex", alignItems: "flex-end", gap: "8px", marginBottom: "8px" }}>
              <span style={{ fontSize: "clamp(56px, 7vw, 88px)", fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1 }}>1</span>
              <span style={{ fontSize: "28px", fontWeight: 700, paddingBottom: "8px" }}>万円</span>
              <span style={{ fontSize: "14px", color: "#555", paddingBottom: "12px" }}>/月（管理費）</span>
            </div>
            <p style={{ fontSize: "14px", color: "#555", marginBottom: "24px" }}>
              ＋ 成果フィー（予約・問い合わせ数に応じて変動、上限3万円）
            </p>
            <p style={{ fontSize: "15px", color: "#888", lineHeight: 1.8 }}>
              成果が出た分だけいただきます。数字はGA4ダッシュボードで常に共有します。
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
