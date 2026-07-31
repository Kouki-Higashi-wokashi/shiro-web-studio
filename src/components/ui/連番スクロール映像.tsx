"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * JPEG連番スクロール映像（design-knowledge.md 11-2準拠・Apple方式）
 * スクロール進捗に連動してCanvasへフレームを描画する。
 * - 最初のフレームは即描画（演出のロード待ちを作らない＝1-3）
 * - 残りは並列プリロードし、進捗に対して読込済みの最寄りフレームを描く
 * - モバイル（767px以下）とreduced-motionは静止フレーム1枚に自動フォールバック
 * - cover描画（画面比率が変わっても歪まない）
 * 使い方はビジュアルアセット活用.mdを参照。
 */
export default function 連番スクロール映像({
  総数,
  パス,
  トリガー,
  静止フレーム = 1,
  className = "",
}: {
  総数: number;
  パス: (index: number) => string; // 1始まり
  トリガー: React.RefObject<HTMLElement | null>;
  静止フレーム?: number;
  className?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const triggerEl = トリガー.current;
    if (!canvas || !triggerEl) return;

    const ctx2d = canvas.getContext("2d");
    if (!ctx2d) return;

    const images: (HTMLImageElement | null)[] = Array(総数).fill(null);
    let currentIndex = 0; // 0始まりの内部index
    let disposed = false;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = canvas.clientWidth * dpr;
      canvas.height = canvas.clientHeight * dpr;
      draw(currentIndex);
    };

    // cover描画（object-fit: cover相当）
    const draw = (index: number) => {
      // 未読込なら手前の読込済みフレームで代替
      let img: HTMLImageElement | null = null;
      for (let i = index; i >= 0; i--) {
        if (images[i]?.complete) {
          img = images[i];
          break;
        }
      }
      if (!img) return;
      const cw = canvas.width;
      const ch = canvas.height;
      const scale = Math.max(cw / img.naturalWidth, ch / img.naturalHeight);
      const dw = img.naturalWidth * scale;
      const dh = img.naturalHeight * scale;
      ctx2d.drawImage(img, (cw - dw) / 2, (ch - dh) / 2, dw, dh);
    };

    const load = (index: number, onload?: () => void) => {
      if (images[index]) return;
      const img = new Image();
      img.src = パス(index + 1);
      img.onload = () => {
        if (disposed) return;
        onload?.();
      };
      images[index] = img;
    };

    const isMobile = window.innerWidth <= 767;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // フォールバック：静止フレーム1枚のみ
    if (isMobile || reduceMotion) {
      const staticIndex = Math.min(Math.max(静止フレーム - 1, 0), 総数 - 1);
      currentIndex = staticIndex;
      load(staticIndex, () => draw(staticIndex));
      resize();
      window.addEventListener("resize", resize);
      return () => {
        disposed = true;
        window.removeEventListener("resize", resize);
      };
    }

    // デスクトップ：最初のフレームを即描画→全フレームを並列プリロード
    load(0, () => draw(currentIndex));
    resize();
    window.addEventListener("resize", resize);

    let next = 1;
    const CONCURRENCY = 8;
    const pump = () => {
      if (disposed || next >= 総数) return;
      const index = next++;
      load(index, () => {
        // 現在位置のフレームが読み込まれたら描き直す
        if (Math.abs(index - currentIndex) <= 1) draw(currentIndex);
        pump();
      });
    };
    for (let i = 0; i < CONCURRENCY; i++) pump();

    const st = ScrollTrigger.create({
      trigger: triggerEl,
      start: "top top",
      end: "bottom bottom",
      scrub: 1,
      onUpdate: (self) => {
        const index = Math.round(self.progress * (総数 - 1));
        if (index !== currentIndex) {
          currentIndex = index;
          draw(index);
        }
      },
    });

    return () => {
      disposed = true;
      st.kill();
      window.removeEventListener("resize", resize);
    };
  }, [総数, パス, トリガー, 静止フレーム]);

  return <canvas ref={canvasRef} aria-hidden="true" className={className} />;
}
