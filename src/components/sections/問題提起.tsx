"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const 悩みリスト = [
  "サイトを作ったのに、\n集客が全然変わらない",
  "高額を払ったのに、\n何の説明もなかった",
  "更新するたびに、\n追加費用を請求される",
  "そもそもサイトがなく、\n競合に負けている",
];

export default function 問題提起() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".prob-heading", {
        clipPath: "inset(0 0 100% 0)",
        y: 40,
        duration: 1.2,
        ease: "power4.out",
        scrollTrigger: { trigger: ".prob-heading", start: "top 85%" },
      });

      gsap.from(".prob-item", {
        clipPath: "inset(0 0 100% 0)",
        y: 60,
        duration: 1,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: { trigger: ".prob-list", start: "top 80%" },
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef}>
      <section style={{ padding: "140px clamp(24px, 8vw, 160px)", background: "#ffffff" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <p style={{ fontSize: "11px", letterSpacing: "0.3em", textTransform: "uppercase", color: "#bbb", marginBottom: "40px" }}>
            Problem
          </p>

          <div className="prob-heading" style={{ clipPath: "inset(0 0 0% 0)", overflow: "hidden", marginBottom: "100px" }}>
            <h2 style={{
              fontSize: "clamp(44px, 7vw, 96px)",
              fontWeight: 800,
              letterSpacing: "-0.04em",
              lineHeight: 1.05,
              color: "#0a0a0a",
            }}>
              こんな悩み、<br />ありませんか？
            </h2>
          </div>

          <div className="prob-list" style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: "2px",
          }}>
            {悩みリスト.map((item, i) => (
              <div
                key={i}
                className="prob-item"
                style={{
                  position: "relative",
                  background: i % 2 === 0 ? "#f7f7f7" : "#f0f0f0",
                  padding: "48px 40px",
                  clipPath: "inset(0 0 0% 0)",
                  minHeight: "220px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  borderRadius: "8px",
                  overflow: "hidden",
                  transition: "background 0.3s, transform 0.3s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "#e8e8e8";
                  e.currentTarget.style.transform = "translateY(-4px)";
                  const line = e.currentTarget.querySelector(".accent-line") as HTMLElement;
                  if (line) line.style.transform = "scaleY(1)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = i % 2 === 0 ? "#f7f7f7" : "#f0f0f0";
                  e.currentTarget.style.transform = "translateY(0)";
                  const line = e.currentTarget.querySelector(".accent-line") as HTMLElement;
                  if (line) line.style.transform = "scaleY(0)";
                }}
              >
                {/* 左アクセントライン */}
                <div
                  className="accent-line"
                  style={{
                    position: "absolute",
                    left: 0,
                    top: 0,
                    width: "2px",
                    height: "100%",
                    background: "#0a0a0a",
                    transform: "scaleY(0)",
                    transformOrigin: "top",
                    transition: "transform 0.3s ease",
                  }}
                />

                <span style={{ fontSize: "12px", fontFamily: "monospace", color: "#ccc" }}>0{i + 1}</span>
                <div>
                  <p style={{
                    fontSize: "clamp(18px, 2vw, 26px)",
                    fontWeight: 700,
                    letterSpacing: "-0.02em",
                    lineHeight: 1.4,
                    color: "#0a0a0a",
                    whiteSpace: "pre-line",
                    marginBottom: "16px",
                  }}>
                    {item}
                  </p>
                  <span style={{
                    fontSize: "11px",
                    color: "#bbb",
                    letterSpacing: "0.05em",
                    display: "flex",
                    alignItems: "center",
                    gap: "4px",
                  }}>
                    よくある悩み →
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
