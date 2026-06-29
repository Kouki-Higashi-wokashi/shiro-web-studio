"use client";

import { useState, useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const questions = [
  { q: "実績がないのに大丈夫ですか？", a: "初月は超低価格のお試しプランをご用意しています。まずサイトの品質を実際に見て判断してください。" },
  { q: "初月のお試し後、強制継続になりますか？", a: "なりません。継続するかどうかはお客様が決めてください。成果が出なければ継続する理由がない、という設計です。" },
  { q: "どんな業種に対応していますか？", a: "個人店舗・小規模事業者であれば業種は問いません。まずご相談ください。" },
  { q: "自分でサイトを更新できますか？", a: "はい。CMSを組み込んで、非エンジニアでも更新できる仕組みにします。" },
  { q: "スマホ対応はされていますか？", a: "全サイト標準でスマホ対応（レスポンシブデザイン）です。" },
  { q: "成果フィーの上限はありますか？", a: "上限は月3万円です。成果が上限を超えた場合も追加請求はしません。" },
];

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  const bodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!bodyRef.current) return;
    gsap.to(bodyRef.current, {
      height: open ? "auto" : 0,
      opacity: open ? 1 : 0,
      duration: 0.4,
      ease: "power2.inOut",
    });
  }, [open]);

  return (
    <div style={{ borderBottom: "1px solid #f0f0f0" }}>
      <button
        onClick={() => setOpen(!open)}
        style={{
          width: "100%",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "28px 0",
          background: "none",
          border: "none",
          cursor: "pointer",
          textAlign: "left",
          gap: "24px",
        }}
      >
        <span style={{ fontSize: "clamp(16px, 1.8vw, 20px)", fontWeight: 600, letterSpacing: "-0.01em" }}>{q}</span>
        <span style={{ fontSize: "24px", color: "#ccc", lineHeight: 1, flexShrink: 0 }}>{open ? "−" : "+"}</span>
      </button>
      <div ref={bodyRef} style={{ height: 0, overflow: "hidden", opacity: 0 }}>
        <p style={{ fontSize: "15px", color: "#888", lineHeight: 1.8, paddingBottom: "28px" }}>{a}</p>
      </div>
    </div>
  );
}

export default function FAQ() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".faq-row", {
        y: 30,
        opacity: 0,
        duration: 0.6,
        stagger: 0.07,
        ease: "power3.out",
        scrollTrigger: { trigger: containerRef.current, start: "top 80%" },
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} style={{ padding: "120px clamp(24px, 8vw, 160px)", background: "#ffffff" }}>
      <div style={{ maxWidth: "900px", margin: "0 auto" }}>
        <p style={{ fontSize: "11px", letterSpacing: "0.3em", textTransform: "uppercase", color: "#999", marginBottom: "32px" }}>
          FAQ
        </p>
        <h2 style={{ fontSize: "clamp(40px, 6vw, 80px)", fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.1, marginBottom: "64px" }}>
          よくある質問
        </h2>
        {questions.map((item, i) => (
          <div key={i} className="faq-row">
            <FaqItem q={item.q} a={item.a} />
          </div>
        ))}
      </div>
    </section>
  );
}
