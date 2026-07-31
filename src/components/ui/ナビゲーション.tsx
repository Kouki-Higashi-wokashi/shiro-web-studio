"use client";

import { useEffect, useRef, useState } from "react";

const LINKS = [
  { label: "サービス", href: "#service" },
  { label: "料金",     href: "#pricing" },
  { label: "実績",     href: "#works"   },
  { label: "FAQ",      href: "#faq"     },
];

const LINE_URL = "https://line.me/ti/p/Rh8EAGxDtu";

export default function ナビゲーション() {
  const [scrolled, setScrolled]   = useState(false);
  const [menuOpen, setMenuOpen]   = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // ヒーロー（ダーク面）を抜けるまでは透明のまま。ヒーロー実寸に閾値を連動させる
    const onScroll = () => {
      const hero = document.querySelector<HTMLElement>(".hero-wrapper");
      const threshold = hero ? Math.max(hero.offsetHeight - window.innerHeight * 0.5, 60) : 60;
      setScrolled(window.scrollY > threshold);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // メニュー外クリックで閉じる
  useEffect(() => {
    if (!menuOpen) return;
    const handler = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [menuOpen]);

  // メニュー開閉中のスクロールロック
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    // ページ内スクロール（Lenisのスムーススクロールと共存）
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  // ヒーロー区間（黒背景）はwhite文字、スクロール後はdark文字
  const textColor = scrolled ? "rgba(10,10,10,0.85)" : "rgba(255,255,255,0.9)";
  const hoverColor = scrolled ? "#000000" : "#ffffff";

  return (
    <>
      <nav
        style={{
          position: "fixed",
          top: 0, left: 0, right: 0,
          zIndex: 200,
          transition: "background 0.4s ease, border-color 0.4s ease, box-shadow 0.4s ease",
          background: scrolled
            ? "rgba(255,255,255,0.82)"
            : "transparent",
          backdropFilter: scrolled ? "blur(20px) saturate(180%)" : "none",
          WebkitBackdropFilter: scrolled ? "blur(20px) saturate(180%)" : "none",
          borderBottom: scrolled
            ? "1px solid rgba(0,0,0,0.07)"
            : "1px solid transparent",
        }}
      >
        <div style={{
          maxWidth: "1280px",
          margin: "0 auto",
          padding: "0 clamp(20px, 5vw, 60px)",
          height: "60px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}>
          {/* ロゴ */}
          <a
            href="#"
            onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}
            style={{
              fontSize: "15px",
              fontWeight: 700,
              letterSpacing: "0.18em",
              color: textColor,
              textDecoration: "none",
              transition: "color 0.4s ease",
            }}
          >
            SHIRO
          </a>

          {/* デスクトップリンク */}
          <ul style={{
            display: "flex",
            gap: "36px",
            listStyle: "none",
            margin: 0,
            padding: 0,
          }}
            className="nav-desktop"
          >
            {LINKS.map(({ label, href }) => (
              <li key={href}>
                <button
                  onClick={() => handleNavClick(href)}
                  style={{
                    background: "none",
                    border: "none",
                    padding: 0,
                    fontSize: "13px",
                    fontWeight: 400,
                    letterSpacing: "0.04em",
                    color: textColor,
                          transition: "color 0.3s ease, opacity 0.3s ease",
                    opacity: 0.7,
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = hoverColor;
                    e.currentTarget.style.opacity = "1";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = textColor;
                    e.currentTarget.style.opacity = "0.7";
                  }}
                >
                  {label}
                </button>
              </li>
            ))}
          </ul>

          {/* CTA + ハンバーガー */}
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            {/* CTAボタン（デスクトップ） */}
            <a
              href={LINE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="nav-cta-desktop"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                padding: "9px 22px",
                borderRadius: "100px",
                fontSize: "12px",
                fontWeight: 500,
                letterSpacing: "0.06em",
                textDecoration: "none",
                transition: "background 0.3s ease, color 0.3s ease, border-color 0.3s ease",
                  background: scrolled ? "#0a0a0a" : "rgba(255,255,255,0.15)",
                color: scrolled ? "#ffffff" : "rgba(255,255,255,0.9)",
                border: scrolled
                  ? "1px solid #0a0a0a"
                  : "1px solid rgba(255,255,255,0.35)",
              }}
              onMouseEnter={(e) => {
                if (scrolled) {
                  e.currentTarget.style.background = "#333";
                } else {
                  e.currentTarget.style.background = "rgba(255,255,255,0.28)";
                  e.currentTarget.style.borderColor = "rgba(255,255,255,0.7)";
                }
              }}
              onMouseLeave={(e) => {
                if (scrolled) {
                  e.currentTarget.style.background = "#0a0a0a";
                } else {
                  e.currentTarget.style.background = "rgba(255,255,255,0.15)";
                  e.currentTarget.style.borderColor = "rgba(255,255,255,0.35)";
                }
              }}
            >
              無料相談
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
                <path d="M1 9L9 1M9 1H3M9 1V7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </a>

            {/* ハンバーガーボタン */}
            <button
              aria-label={menuOpen ? "メニューを閉じる" : "メニューを開く"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(!menuOpen)}
              className="nav-hamburger"
              style={{
                background: "none",
                border: "none",
                padding: "6px",
                  display: "flex",
                flexDirection: "column",
                gap: "5px",
                alignItems: "center",
                justifyContent: "center",
                width: "32px",
                height: "32px",
              }}
            >
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  style={{
                    display: "block",
                    width: i === 1 ? "16px" : "22px",
                    height: "1.5px",
                    background: textColor,
                    transition: "all 0.3s ease",
                    transformOrigin: "center",
                    transform: menuOpen
                      ? i === 0 ? "translateY(6.5px) rotate(45deg)" : i === 2 ? "translateY(-6.5px) rotate(-45deg)" : "scaleX(0)"
                      : "none",
                    opacity: menuOpen && i === 1 ? 0 : 1,
                  }}
                />
              ))}
            </button>
          </div>
        </div>
      </nav>

      {/* モバイルメニュー */}
      <div
        ref={menuRef}
        style={{
          position: "fixed",
          top: 0, left: 0, right: 0, bottom: 0,
          zIndex: 190,
          background: "rgba(8,8,8,0.97)",
          backdropFilter: "blur(24px)",
          WebkitBackdropFilter: "blur(24px)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: "0",
          transition: "opacity 0.35s ease, transform 0.35s ease",
          opacity: menuOpen ? 1 : 0,
          transform: menuOpen ? "translateY(0)" : "translateY(-12px)",
          pointerEvents: menuOpen ? "auto" : "none",
        }}
      >
        <nav style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "4px" }}>
          {LINKS.map(({ label, href }) => (
            <button
              key={href}
              onClick={() => handleNavClick(href)}
              style={{
                background: "none",
                border: "none",
                padding: "18px 40px",
                fontSize: "clamp(28px, 6vw, 44px)",
                fontWeight: 700,
                color: "rgba(255,255,255,0.88)",
                letterSpacing: "-0.02em",
                  transition: "color 0.2s ease",
              }}
              onMouseEnter={(e) => { e.currentTarget.style.color = "#ffffff"; }}
              onMouseLeave={(e) => { e.currentTarget.style.color = "rgba(255,255,255,0.88)"; }}
            >
              {label}
            </button>
          ))}
          <a
            href={LINE_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuOpen(false)}
            style={{
              marginTop: "32px",
              display: "inline-flex",
              alignItems: "center",
              gap: "10px",
              padding: "16px 40px",
              borderRadius: "100px",
              border: "1px solid rgba(255,255,255,0.3)",
              color: "rgba(255,255,255,0.9)",
              fontSize: "14px",
              fontWeight: 500,
              letterSpacing: "0.08em",
              textDecoration: "none",
              background: "rgba(255,255,255,0.07)",
            }}
          >
            LINEで無料相談する
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
              <path d="M1 11L11 1M11 1H4M11 1V8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </a>
        </nav>
      </div>

      <style>{`
        @media (min-width: 768px) {
          .nav-hamburger { display: none !important; }
        }
        @media (max-width: 767px) {
          .nav-desktop { display: none !important; }
          .nav-cta-desktop { display: none !important; }
        }
      `}</style>
    </>
  );
}
