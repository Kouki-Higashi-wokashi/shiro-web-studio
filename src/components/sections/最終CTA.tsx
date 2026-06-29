"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function 最終CTA() {
  const sectionRef = useRef<HTMLElement>(null);
  const charsRef   = useRef<HTMLSpanElement[]>([]);
  const subRef     = useRef<HTMLParagraphElement>(null);
  const ctaRef     = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const chars = charsRef.current.filter(Boolean);
      gsap.set(chars, { y: "110%", opacity: 0 });

      gsap.to(chars, {
        y: "0%",
        opacity: 1,
        duration: 1.1,
        stagger: 0.045,
        ease: "power4.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 80%" },
      });

      gsap.from(subRef.current, {
        y: 24,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 75%" },
        delay: 0.5,
      });

      gsap.from(ctaRef.current, {
        y: 24,
        opacity: 0,
        duration: 0.7,
        ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 75%" },
        delay: 0.7,
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const line1 = "まず、".split("");
  const line2 = "話だけでも。".split("");

  return (
    <section
      ref={sectionRef}
      style={{
        position: "relative",
        padding: "200px clamp(24px, 8vw, 160px)",
        background: "#0a0a0a",
        color: "#fff",
        textAlign: "center",
        overflow: "hidden",
      }}
    >
      {/* パルスグロー */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          pointerEvents: "none",
          zIndex: 0,
        }}
      >
        <div style={{
          width: "600px",
          height: "600px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(255,255,255,0.12) 0%, transparent 70%)",
          animation: "ctaPulse 4s ease-in-out infinite",
        }} />
      </div>

      <div style={{ position: "relative", zIndex: 1, maxWidth: "800px", margin: "0 auto" }}>
        {/* 文字スプリット見出し */}
        <div style={{ overflow: "hidden", lineHeight: 0.95, marginBottom: "4px" }}>
          <div style={{ display: "flex", justifyContent: "center" }}>
            {line1.map((char, i) => (
              <span
                key={i}
                ref={(el) => { if (el) charsRef.current[i] = el; }}
                style={{
                  display: "inline-block",
                  fontSize: "clamp(64px, 12vw, 160px)",
                  fontWeight: 800,
                  letterSpacing: "-0.04em",
                  lineHeight: 1,
                }}
              >
                {char}
              </span>
            ))}
          </div>
        </div>
        <div style={{ overflow: "hidden", lineHeight: 0.95, marginBottom: "40px" }}>
          <div style={{ display: "flex", justifyContent: "center" }}>
            {line2.map((char, i) => (
              <span
                key={i}
                ref={(el) => { if (el) charsRef.current[line1.length + i] = el; }}
                style={{
                  display: "inline-block",
                  fontSize: "clamp(64px, 12vw, 160px)",
                  fontWeight: 800,
                  letterSpacing: "-0.04em",
                  lineHeight: 1,
                }}
              >
                {char}
              </span>
            ))}
          </div>
        </div>

        <p ref={subRef} style={{ fontSize: "18px", color: "rgba(255,255,255,0.4)", marginBottom: "56px" }}>
          費用・納期・内容、何でもお気軽にどうぞ。
        </p>

        <a
          ref={ctaRef}
          href="https://line.me/ti/p/Rh8EAGxDtu"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "12px",
            background: "#fff",
            color: "#0a0a0a",
            padding: "20px 48px",
            borderRadius: "100px",
            fontSize: "15px",
            fontWeight: 600,
            letterSpacing: "0.05em",
            textDecoration: "none",
            transition: "background 0.25s, color 0.25s, transform 0.25s",
            cursor: "none",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = "#0a0a0a";
            e.currentTarget.style.color = "#fff";
            e.currentTarget.style.transform = "scale(1.04)";
            e.currentTarget.style.boxShadow = "0 0 0 1px rgba(255,255,255,0.3)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "#fff";
            e.currentTarget.style.color = "#0a0a0a";
            e.currentTarget.style.transform = "scale(1)";
            e.currentTarget.style.boxShadow = "none";
          }}
        >
          LINEで無料相談する <span style={{ opacity: 0.4 }}>↗</span>
        </a>
      </div>

      <style>{`
        @keyframes ctaPulse {
          0%, 100% { opacity: 0.08; transform: scale(1); }
          50%       { opacity: 0.18; transform: scale(1.25); }
        }
      `}</style>
    </section>
  );
}
