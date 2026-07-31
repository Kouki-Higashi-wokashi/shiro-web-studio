"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import * as THREE from "three";

/**
 * 開幕演出（design-knowledge.md 13-7・21-8準拠。ナラティブ型多段開幕の例外・約4.5秒）
 * ①暗闇にモニターが浮かぶ→②画面へ高速ズームして吸い込まれる→③大量のエラーダイアログが
 * 乱舞→④弾けて消える→⑤SHIROロゴが目立つ動きで登場→⑥舞台ごとスライドしてヒーローへ。
 * 「サイトの悩みをSHIROが一掃する」を開幕の一瞬で見せるナラティブ。
 */

const DIALOG_COUNT = 10;

const ダイアログ内容 = [
  { タイトル: "集客エラー", コード: "ERROR: NO_CONVERSION" },
  { タイトル: "SEO未認識", コード: "ERROR: NOT_INDEXED" },
  { タイトル: "放置サイト警告", コード: "WARNING: SITE_ABANDONED" },
  { タイトル: "費用過剰アラート", コード: "ERROR: OVERPAYMENT" },
  { タイトル: "更新不可エラー", コード: "ERROR: ACCESS_DENIED" },
  { タイトル: "速度警告", コード: "ERROR: SLOW_PAGESPEED" },
  { タイトル: "競合比較レポート", コード: "ALERT: COMPETITOR_AHEAD" },
  { タイトル: "モバイル表示エラー", コード: "ERROR: MOBILE_BROKEN" },
  { タイトル: "サポート応答なし", コード: "ERROR: NO_REPLY" },
  { タイトル: "ページが見つかりません", コード: "ERROR: 404_NOT_FOUND" },
] as const;

// 画面外の飛来開始位置（10方向・vw/vh基準で画面サイズに追随）
function 開始位置(i: number) {
  const angle = (i * 360) / DIALOG_COUNT;
  const rad = (angle * Math.PI) / 180;
  return {
    x: `${Math.cos(rad) * 70}vw`,
    y: `${Math.sin(rad) * 70}vh`,
    rot: ((i * 37) % 40) - 20,
  };
}

// 着地時の中心からの散らばり（px・重なりを作る）
function 着地位置(i: number) {
  const angle = (i * 360) / DIALOG_COUNT + 18;
  const rad = (angle * Math.PI) / 180;
  const radius = 90 + (i % 4) * 35;
  return {
    x: Math.cos(rad) * radius,
    y: Math.sin(rad) * radius,
    rot: ((i * 53) % 30) - 15,
  };
}

export default function 開幕演出() {
  const overlayRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const logoRef = useRef<HTMLDivElement>(null);
  const underlineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const overlay = overlayRef.current;
    const canvas = canvasRef.current;
    const stage = stageRef.current;
    const logo = logoRef.current;
    const underline = underlineRef.current;
    if (!overlay || !canvas || !stage || !logo || !underline) return;

    let done = false;
    const complete = () => {
      if (done) return;
      done = true;
      overlay.style.display = "none";
    };

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
      complete();
      return;
    }

    // ── モニターシーン（Three.js。procedural・外部アセットなし） ──
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, window.innerWidth / window.innerHeight, 0.05, 100);
    camera.position.set(0, 0, 8);

    scene.add(new THREE.AmbientLight(0xffffff, 0.6));
    const dirLight = new THREE.DirectionalLight(0xffffff, 0.9);
    dirLight.position.set(2, 3, 4);
    scene.add(dirLight);

    const monitor = new THREE.Group();
    const bezel = new THREE.Mesh(
      new THREE.BoxGeometry(4.3, 2.9, 0.18),
      new THREE.MeshStandardMaterial({ color: 0xe5e5e5, roughness: 0.5, metalness: 0.1 })
    );
    monitor.add(bezel);
    const screenMat = new THREE.MeshBasicMaterial({ color: 0x0a0a0a });
    const screen = new THREE.Mesh(new THREE.PlaneGeometry(3.9, 2.5), screenMat);
    screen.position.z = 0.1;
    monitor.add(screen);
    const neck = new THREE.Mesh(
      new THREE.BoxGeometry(0.3, 0.7, 0.2),
      new THREE.MeshStandardMaterial({ color: 0xcfcfcf, roughness: 0.6 })
    );
    neck.position.y = -1.75;
    monitor.add(neck);
    const base = new THREE.Mesh(
      new THREE.BoxGeometry(1.3, 0.1, 0.7),
      new THREE.MeshStandardMaterial({ color: 0xcfcfcf, roughness: 0.6 })
    );
    base.position.y = -2.1;
    monitor.add(base);
    monitor.scale.setScalar(0.01);
    scene.add(monitor);

    const onResize = () => {
      renderer.setSize(window.innerWidth, window.innerHeight);
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
    };
    window.addEventListener("resize", onResize);

    let raf = 0;
    const render = () => {
      renderer.render(scene, camera);
      raf = requestAnimationFrame(render);
    };
    render();

    // ── ダイアログ舞台の初期化 ──
    const cards = cardRefs.current.filter((c): c is HTMLDivElement => !!c);
    cards.forEach((card, i) => {
      const s = 開始位置(i);
      gsap.set(card, { xPercent: -50, yPercent: -50, x: s.x, y: s.y, rotate: s.rot });
    });
    gsap.set(stage, { autoAlpha: 0 });
    gsap.set(logo, { xPercent: -50, yPercent: -50, scale: 0.4, opacity: 0 });
    gsap.set(underline, { scaleX: 0, transformOrigin: "left center" });

    const tl = gsap.timeline({ onComplete: complete });

    // ①暗闇にモニターが浮かび上がる
    tl.to(monitor.scale, { x: 1, y: 1, z: 1, duration: 0.45, ease: "power2.out" });

    // ②画面へ高速ズーム→吸い込まれる（画面が発光してホワイトアウト）
    tl.to(
      camera.position,
      { z: -1.2, duration: 0.85, ease: "power3.in" },
      "-=0.05"
    );
    tl.to(camera, { fov: 92, duration: 0.85, ease: "power3.in", onUpdate: () => camera.updateProjectionMatrix() }, "<");
    tl.to(screenMat.color, { r: 1, g: 1, b: 1, duration: 0.5, ease: "power2.in" }, "-=0.5");

    // 吸い込まれきった瞬間：3Dシーンを隠し、ダイアログ舞台へハードカット
    tl.call(() => {
      canvas.style.display = "none";
      cancelAnimationFrame(raf);
    });
    tl.set(stage, { autoAlpha: 1 });

    // ③大量のエラーダイアログが四方から飛び込んで乱舞する
    cards.forEach((card, i) => {
      const l = 着地位置(i);
      tl.to(
        card,
        { x: l.x, y: l.y, rotate: l.rot, duration: 0.55, ease: "back.out(1.3)" },
        i === 0 ? "+=0" : "<0.08"
      );
    });
    cards.forEach((card, i) => {
      tl.to(
        card,
        { rotate: `+=${i % 2 === 0 ? 5 : -5}`, duration: 0.16, yoyo: true, repeat: 1, ease: "sine.inOut" },
        i === 0 ? "-=0.3" : "<0.05"
      );
    });

    // ④弾けて消える
    tl.to(
      cards,
      { scale: 1.3, y: "-=60", opacity: 0, duration: 0.4, ease: "power2.in", stagger: 0.04 },
      "+=0.1"
    );

    // ⑤SHIROロゴが目立つ動きで登場
    tl.to(logo, { scale: 1, opacity: 1, duration: 0.5, ease: "back.out(1.7)" }, "-=0.15");
    tl.to(underline, { scaleX: 1, duration: 0.4, ease: "power2.out" }, "-=0.15");

    // ⑥保持してから舞台ごとスライドしてヒーローへ
    tl.to(stage, { y: "-100%", duration: 0.4, ease: "power3.in" }, "+=0.4");

    const skip = () => {
      cancelAnimationFrame(raf);
      canvas.style.display = "none";
      tl.progress(1);
      complete();
    };
    overlay.addEventListener("click", skip);

    return () => {
      overlay.removeEventListener("click", skip);
      window.removeEventListener("resize", onResize);
      cancelAnimationFrame(raf);
      tl.kill();
      renderer.dispose();
      bezel.geometry.dispose();
      screen.geometry.dispose();
      neck.geometry.dispose();
      base.geometry.dispose();
    };
  }, []);

  return (
    <div ref={overlayRef} aria-hidden="true" className="fixed inset-0 z-[500] cursor-pointer overflow-hidden bg-ink">
      {/* モニターシーン（Three.js） */}
      <canvas ref={canvasRef} className="absolute inset-0 z-0 h-full w-full" />

      {/* ダイアログ舞台（暗転後にハードカットで表示） */}
      <div ref={stageRef} className="absolute inset-0 z-10 bg-ink">
        {ダイアログ内容.map((item, i) => (
          <div
            key={i}
            ref={(el) => {
              cardRefs.current[i] = el;
            }}
            className="absolute left-1/2 top-1/2 w-60 overflow-hidden rounded-md border border-line-hover bg-white shadow-lg"
          >
            <div className="flex items-center gap-1.5 border-b border-line bg-base-subtle px-3 py-2">
              <span className="h-2 w-2 rounded-full bg-line-hover" />
              <span className="h-2 w-2 rounded-full bg-line" />
              <span className="h-2 w-2 rounded-full bg-line" />
              <span className="flex-1 truncate text-center text-[10px] font-medium tracking-wide text-muted">
                {item.タイトル}
              </span>
            </div>
            <div className="p-3">
              <p className="font-mono text-[9px] tracking-wider text-disabled">{item.コード}</p>
            </div>
          </div>
        ))}

        {/* SHIROロゴ */}
        <div ref={logoRef} className="absolute left-1/2 top-1/2 flex flex-col items-center">
          <span className="text-display font-bold tracking-[0.18em] text-white">SHIRO</span>
          <div ref={underlineRef} className="mt-3 h-[3px] w-full bg-white" />
        </div>
      </div>
    </div>
  );
}
