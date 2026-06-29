"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import * as THREE from "three";

gsap.registerPlugin(ScrollTrigger);

const WIN_DATA = [
  {
    title: "集客エラー — 致命的",
    x: -32, y: -22, rotate: -5, z: 4, width: 300,
    shake: false, blink: false, icon: "❌",
    body: "先月の新規問い合わせ\n───────────────\n0 件\n\nサイト経由の売上\n───────────────\n¥0\n\nERROR: NO_CONVERSION_0001",
    buttons: ["閉じる", "無視する"],
  },
  {
    title: "SEO.exe — 応答なし",
    x: 18, y: -28, rotate: 4, z: 6, width: 280,
    shake: true, blink: false, icon: "⚠️",
    body: "Googleに存在を認識されていません\n\n検索表示回数: 0回\nターゲットKW順位: 圏外\n\n→ 即時対応が必要です",
    buttons: ["OK"],
  },
  {
    title: "システム通知",
    x: 36, y: -5, rotate: -3, z: 3, width: 265,
    shake: false, blink: false, icon: "ℹ️",
    body: "このサイトは 3年間 放置されています\n\n最終更新: 2021年\n平均滞在時間: 3秒\n直帰率: 94%",
    buttons: ["わかった"],
  },
  {
    title: "費用過剰アラート",
    x: -38, y: 8, rotate: 6, z: 5, width: 290,
    shake: false, blink: true, icon: "💸",
    body: "過払いが検出されました\n───────────────\n支払済み: ¥1,200,000\n実際の効果: ¥0相当\n\nERROR: SCAM_VENDOR_01",
    buttons: ["返金請求", "泣き寝入り"],
  },
  {
    title: "更新不可エラー",
    x: 10, y: 18, rotate: -4, z: 7, width: 270,
    shake: true, blink: false, icon: "🔒",
    body: "ページを編集できません\n\nパスワード: 不明\n保守業者: 連絡不通\n\nこの状態は 1年8ヶ月 続いています",
    buttons: ["諦める"],
  },
  {
    title: "速度警告 — 緊急",
    x: 34, y: 22, rotate: 3, z: 4, width: 285,
    shake: false, blink: false, icon: "🐌",
    body: "Pagespeed スコア\n───────────────\nモバイル: 23 / 100\n\n機会損失 (推定)\n月額 ¥450,000",
    buttons: ["詳細を見る", "無視"],
  },
  {
    title: "競合比較レポート",
    x: -28, y: 28, rotate: -6, z: 6, width: 305,
    shake: false, blink: true, icon: "📉",
    body: "競合他社がSHIROを導入しました\n\n彼らの問い合わせ: +340% 増\nあなたの変化: ──\n\n→ 時間が経つほど差は広がります",
    buttons: ["今すぐ対処", "手遅れになる"],
  },
  {
    title: "モバイル表示エラー",
    x: -5, y: -8, rotate: 2, z: 8, width: 275,
    shake: true, blink: false, icon: "📱",
    body: "スマートフォンで閲覧不可\n───────────────\nレイアウト崩壊率: 87%\nモバイルユーザー比率: 78%\n\n→ 今すぐ修正が必要です",
    buttons: ["修正する", "放置する"],
  },
];

export default function ヒーロー() {
  const canvasRef    = useRef<HTMLCanvasElement>(null);
  const wrapperRef   = useRef<HTMLDivElement>(null);
  const charsRef     = useRef<HTMLSpanElement[]>([]);
  const textGroupRef = useRef<HTMLDivElement>(null);
  const winRefs      = useRef<(HTMLDivElement | null)[]>(Array(WIN_DATA.length).fill(null));

  // ── Three.js WebGL パーティクル ──────────────────────────────
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);

    const scene  = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.z = 4;

    const COUNT = 2500;
    const pos   = new Float32Array(COUNT * 3);
    const sc    = new Float32Array(COUNT);
    for (let i = 0; i < COUNT; i++) {
      pos[i * 3]     = (Math.random() - 0.5) * 14;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 14;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 8;
      sc[i] = Math.random();
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    geo.setAttribute("aScale",   new THREE.BufferAttribute(sc, 1));

    const mat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      vertexShader: `
        attribute float aScale;
        uniform float uTime;
        void main() {
          vec3 p = position;
          p.y += sin(uTime * 0.25 + position.x * 0.6) * 0.18;
          p.x += cos(uTime * 0.18 + position.z * 0.4) * 0.12;
          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          gl_PointSize = aScale * 3.0 * (1.0 / -mv.z);
          gl_Position  = projectionMatrix * mv;
        }
      `,
      fragmentShader: `
        void main() {
          float d = length(gl_PointCoord - 0.5);
          if (d > 0.5) discard;
          gl_FragColor = vec4(1.0, 1.0, 1.0, (1.0 - d * 2.0) * 0.22);
        }
      `,
      uniforms: { uTime: { value: 0 } },
    });
    const points = new THREE.Points(geo, mat);
    scene.add(points);

    let camTarget = { x: 0, y: 0 };
    const onMouse = (e: MouseEvent) => {
      camTarget.x = (e.clientX / window.innerWidth  - 0.5) *  0.5;
      camTarget.y = (e.clientY / window.innerHeight - 0.5) * -0.5;
    };
    const onResize = () => {
      renderer.setSize(window.innerWidth, window.innerHeight);
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
    };
    window.addEventListener("mousemove", onMouse);
    window.addEventListener("resize", onResize);

    let raf: number;
    const clock = new THREE.Clock();
    const tick = () => {
      raf = requestAnimationFrame(tick);
      mat.uniforms.uTime.value = clock.getElapsedTime();
      camera.position.x += (camTarget.x - camera.position.x) * 0.04;
      camera.position.y += (camTarget.y - camera.position.y) * 0.04;
      camera.lookAt(scene.position);
      renderer.render(scene, camera);
    };
    tick();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMouse);
      window.removeEventListener("resize", onResize);
      renderer.dispose();
      geo.dispose();
      mat.dispose();
    };
  }, []);

  // ── GSAP スクロールアニメーション ───────────────────────────
  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;

    const ctx = gsap.context(() => {
      // ウィンドウ入場（ページロード時）
      winRefs.current.forEach((win, i) => {
        if (!win) return;
        gsap.from(win, {
          scale: 0.55,
          opacity: 0,
          y: -70 + (i % 3) * 25,
          x: i % 2 === 0 ? -40 : 40,
          duration: 1.3,
          ease: "back.out(1.4)",
          delay: 0.05 + i * 0.07,
        });
      });

      // テキストを初期非表示に
      gsap.set(textGroupRef.current, { opacity: 0, y: 60 });
      const chars = charsRef.current.filter(Boolean);
      gsap.set(chars, { y: "110%", opacity: 0 });

      // スクロール連動タイムライン（350vhの区間）
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: wrapper,
          start: "top top",
          end: "bottom bottom",
          scrub: 1.5,
        },
      });

      // ウィンドウを順番に閉じる
      winRefs.current.forEach((win, i) => {
        if (!win) return;
        tl.to(win,
          { scale: 0.75, opacity: 0, duration: 0.4, ease: "power2.in" },
          i * 0.45
        );
      });

      // テキストフェードイン（全ウィンドウ閉鎖後）
      const textStart = WIN_DATA.length * 0.45 + 0.2;
      tl.to(textGroupRef.current,
        { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" },
        textStart
      );
      tl.to(chars,
        { y: "0%", opacity: 1, duration: 0.6, stagger: 0.04, ease: "power3.out" },
        textStart + 0.1
      );
    }, wrapper);

    return () => ctx.revert();
  }, []);

  const line1 = "そのサイト、".split("");
  const line2 = "機能してる？".split("");

  return (
    <div ref={wrapperRef} style={{ position: "relative", height: "350vh" }}>
      {/* ── sticky ビューポート ─────────────────────────────── */}
      <section style={{
        position: "sticky", top: 0,
        height: "100vh", minHeight: "640px",
        background: "#080808",
        overflow: "hidden",
        cursor: "none",
      }}>
        {/* WebGL canvas */}
        <canvas ref={canvasRef} style={{ position: "absolute", inset: 0, zIndex: 0 }} />

        {/* グレインテクスチャ */}
        <svg aria-hidden="true" style={{
          position: "absolute", inset: 0, zIndex: 1,
          width: "100%", height: "100%",
          opacity: 0.055, pointerEvents: "none",
        }}>
          <filter id="heroGrain">
            <feTurbulence type="fractalNoise" baseFrequency="0.68" numOctaves="3" stitchTiles="stitch" />
            <feColorMatrix type="saturate" values="0" />
          </filter>
          <rect width="100%" height="100%" filter="url(#heroGrain)" />
        </svg>

        {/* スキャンライン */}
        <div aria-hidden="true" style={{
          position: "absolute", inset: 0, zIndex: 2, pointerEvents: "none",
          backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(0,0,0,0.04) 3px, rgba(0,0,0,0.04) 4px)",
        }} />

        {/* ビネット */}
        <div aria-hidden="true" style={{
          position: "absolute", inset: 0, zIndex: 2, pointerEvents: "none",
          background: "radial-gradient(ellipse 90% 90% at 50% 50%, rgba(8,8,8,0) 15%, rgba(8,8,8,0.72) 90%)",
        }} />

        {/* ── エラーウィンドウ群 ─────────────────────────────── */}
        {WIN_DATA.map((win, i) => (
          <div
            key={i}
            ref={(el) => { winRefs.current[i] = el; }}
            style={{
              position: "absolute",
              left: `calc(50% + ${win.x}vw)`,
              top:  `calc(50% + ${win.y}vh)`,
              transform: `translate(-50%, -50%) rotate(${win.rotate}deg)`,
              zIndex: 10 + win.z,
              width: `${win.width}px`,
              borderRadius: "10px",
              overflow: "hidden",
              background: "rgba(24, 24, 24, 0.97)",
              border: "1px solid rgba(255,255,255,0.1)",
              boxShadow: "0 24px 80px rgba(0,0,0,0.9), 0 0 0 1px rgba(255,255,255,0.05)",
              backdropFilter: "blur(24px)",
            }}
          >
            {/* shake / blink は内側ラッパーに適用（GSAPの外側refと分離） */}
            <div className={win.shake ? "win-shake" : win.blink ? "win-blink" : ""}>
              {/* タイトルバー */}
              <div style={{
                padding: "9px 14px",
                background: "rgba(42, 42, 42, 0.95)",
                borderBottom: "1px solid rgba(255,255,255,0.07)",
                display: "flex", alignItems: "center", gap: "7px",
              }}>
                <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#ff5f57", flexShrink: 0, boxShadow: "0 0 5px rgba(255,95,87,0.5)" }} />
                <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#febc2e", flexShrink: 0 }} />
                <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#28c840", flexShrink: 0 }} />
                <span style={{
                  flex: 1, textAlign: "center",
                  fontSize: "11px", fontWeight: 500,
                  color: "rgba(255,255,255,0.6)",
                  letterSpacing: "0.01em",
                  overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",
                }}>
                  {win.title}
                </span>
              </div>
              {/* コンテンツ */}
              <div style={{ padding: "14px 16px" }}>
                <div style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
                  <span style={{ fontSize: "22px", flexShrink: 0, lineHeight: 1.2 }}>{win.icon}</span>
                  <pre style={{
                    margin: 0,
                    fontSize: "11px",
                    color: "rgba(255,255,255,0.68)",
                    lineHeight: 1.72,
                    fontFamily: '"SF Mono", "Menlo", "Monaco", monospace',
                    whiteSpace: "pre-wrap",
                    wordBreak: "break-word",
                  }}>
                    {win.body}
                  </pre>
                </div>
                {/* ボタン */}
                <div style={{
                  marginTop: "14px",
                  display: "flex", gap: "8px", justifyContent: "flex-end",
                }}>
                  {win.buttons.map((btn, j) => (
                    <button key={j} style={{
                      padding: "5px 14px",
                      borderRadius: "5px",
                      border: j === 0
                        ? "1px solid rgba(255,255,255,0.28)"
                        : "1px solid rgba(255,255,255,0.1)",
                      background: j === 0
                        ? "rgba(255,255,255,0.1)"
                        : "rgba(255,255,255,0.04)",
                      color: "rgba(255,255,255,0.72)",
                      fontSize: "11px",
                      cursor: "none",
                      letterSpacing: "0.01em",
                    }}>
                      {btn}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* ── メインテキスト（スクロール完了後に出現） ─────────── */}
        <div ref={textGroupRef} style={{
          position: "absolute", inset: 0,
          zIndex: 30,
          display: "flex", flexDirection: "column",
          alignItems: "center", justifyContent: "center",
          padding: "0 clamp(20px, 5vw, 80px)",
          textAlign: "center",
          pointerEvents: "none",
        }}>
          <div className="shiro-glitch">
            <div style={{ overflow: "hidden", lineHeight: 0.95 }}>
              <div style={{ display: "flex", justifyContent: "center" }}>
                {line1.map((char, i) => (
                  <span key={i}
                    ref={(el) => { if (el) charsRef.current[i] = el; }}
                    style={{
                      display: "inline-block",
                      fontSize: "clamp(52px, 10.5vw, 160px)",
                      fontWeight: 800, color: "#ffffff",
                      letterSpacing: "-0.03em",
                    }}>
                    {char}
                  </span>
                ))}
              </div>
            </div>
            <div style={{ overflow: "hidden", lineHeight: 0.95 }}>
              <div style={{ display: "flex", justifyContent: "center" }}>
                {line2.map((char, i) => (
                  <span key={i}
                    ref={(el) => { if (el) charsRef.current[line1.length + i] = el; }}
                    style={{
                      display: "inline-block",
                      fontSize: "clamp(52px, 10.5vw, 160px)",
                      fontWeight: 800, color: "#ffffff",
                      letterSpacing: "-0.03em",
                    }}>
                    {char}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <p style={{
            marginTop: "clamp(24px, 4vw, 56px)",
            fontSize: "clamp(12px, 1.4vw, 17px)",
            color: "rgba(255,255,255,0.35)",
            letterSpacing: "0.25em",
            textTransform: "uppercase",
            marginBottom: "clamp(32px, 4vw, 56px)",
          }}>
            SHIRO WEB STUDIO — 正直なWeb制作
          </p>

          <a
            href="https://line.me/ti/p/Rh8EAGxDtu"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-flex", alignItems: "center", gap: "12px",
              border: "1px solid rgba(255,255,255,0.3)",
              color: "#fff",
              padding: "16px 40px",
              borderRadius: "100px",
              fontSize: "13px", fontWeight: 500,
              letterSpacing: "0.12em",
              textDecoration: "none",
              backdropFilter: "blur(10px)",
              background: "rgba(255,255,255,0.05)",
              transition: "border-color 0.3s, background 0.3s",
              pointerEvents: "auto",
              cursor: "none",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = "rgba(255,255,255,0.8)";
              e.currentTarget.style.background = "rgba(255,255,255,0.12)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "rgba(255,255,255,0.3)";
              e.currentTarget.style.background = "rgba(255,255,255,0.05)";
            }}
          >
            LINEで無料相談する
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M1 13L13 1M13 1H4M13 1V10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </a>
        </div>

        {/* スクロールインジケーター */}
        <div style={{
          position: "absolute", bottom: "40px", left: "50%",
          transform: "translateX(-50%)",
          zIndex: 35,
          display: "flex", flexDirection: "column", alignItems: "center", gap: "10px",
        }}>
          <span style={{ fontSize: "10px", color: "rgba(255,255,255,0.2)", letterSpacing: "0.4em", textTransform: "uppercase" }}>
            Scroll
          </span>
          <div style={{
            width: "1px", height: "60px",
            background: "linear-gradient(to bottom, rgba(255,255,255,0.3), transparent)",
            animation: "scrollLine 2s ease-in-out infinite",
          }} />
        </div>

        <style>{`
          @keyframes scrollLine {
            0%      { transform: scaleY(0); transform-origin: top; }
            50%     { transform: scaleY(1); transform-origin: top; }
            50.001% { transform: scaleY(1); transform-origin: bottom; }
            100%    { transform: scaleY(0); transform-origin: bottom; }
          }
          @keyframes winShake {
            0%, 100% { transform: translate(0, 0); }
            20%      { transform: translate(-2px, -1px); }
            40%      { transform: translate(2px,  1px); }
            60%      { transform: translate(-1px, 2px); }
            80%      { transform: translate(1px, -2px); }
          }
          @keyframes winBlink {
            0%, 48%, 100% { opacity: 1; }
            50%, 95%      { opacity: 0.6; }
          }
          @keyframes shiroGlitch {
            0%,  82%, 100% { clip-path: inset(0 0 0 0); transform: none; }
            83%  { clip-path: inset(12% 0 68% 0); transform: translateX(-5px); }
            84%  { clip-path: inset(58% 0 22% 0); transform: translateX( 5px); }
            85%  { clip-path: inset(30% 0 48% 0); transform: translateX(-3px); }
            86%  { clip-path: inset(0 0 0 0);     transform: none; }
            92%  { clip-path: inset(70% 0 8% 0);  transform: translateX( 3px); }
            93%  { clip-path: inset(0 0 0 0);     transform: none; }
          }
          .win-shake   { animation: winShake  0.15s infinite; }
          .win-blink   { animation: winBlink  1.3s  infinite; }
          .shiro-glitch { animation: shiroGlitch 8s  infinite; }
        `}</style>
      </section>
    </div>
  );
}
