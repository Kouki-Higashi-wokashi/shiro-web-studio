"use client";

import { useRef } from "react";
import ボタン from "@/components/ui/ボタン";
import マグネティック from "@/components/ui/マグネティック";
import 連番スクロール映像 from "@/components/ui/連番スクロール映像";

// フレームパスは安定参照にする（再レンダーでのエフェクト再実行を防ぐ）
const フレームパス = (i: number) => `/frames/frame_${String(i).padStart(4, "0")}.jpg`;

/**
 * ヒーロー（design-knowledge.md 第1章・11-2準拠）
 * - 見出し→サブコピー→CTAは即時表示（LCP保護。演出でゲートしない）
 * - 背景はJPEG連番スクロール：散らばった粒子がスクロールで絹の波へ「整っていく」
 *   （乱雑なサイト→SHIROが整える、のブランドナラティブ）
 * - スクラブ距離1200px（6-3の上限+=1500以内）。モバイル・reduced-motionは静止1枚
 */
export default function ヒーロー() {
  const wrapperRef = useRef<HTMLDivElement>(null);

  return (
    <div
      ref={wrapperRef}
      className="hero-wrapper relative h-svh md:h-[calc(100svh+1200px)]"
    >
      <section className="sticky top-0 flex h-svh min-h-[640px] flex-col items-center justify-center overflow-hidden bg-ink px-6">
        {/* JPEG連番スクロール映像（デスクトップ）／静止フレーム（モバイル・reduced-motion） */}
        <連番スクロール映像
          総数={240}
          パス={フレームパス}
          トリガー={wrapperRef}
          静止フレーム={150}
          className="absolute inset-0 z-0 h-full w-full"
        />

        {/* グレインテクスチャ */}
        <svg aria-hidden="true" className="pointer-events-none absolute inset-0 z-[1] h-full w-full opacity-[0.05]">
          <filter id="heroGrain">
            <feTurbulence type="fractalNoise" baseFrequency="0.68" numOctaves="3" stitchTiles="stitch" />
            <feColorMatrix type="saturate" values="0" />
          </filter>
          <rect width="100%" height="100%" filter="url(#heroGrain)" />
        </svg>

        {/* ビネット（テキストの可読性確保） */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[1]"
          style={{ background: "radial-gradient(ellipse 80% 75% at 50% 50%, rgba(10,10,10,0.15) 0%, rgba(10,10,10,0.72) 100%)" }}
        />

        {/* 見出し→サブコピー→CTA（縦積み3層。SSR時点で完全表示＝LCP保護） */}
        <div className="relative z-10 flex max-w-4xl flex-col items-center text-center">
          <p className="mb-8 text-label uppercase tracking-[0.3em] text-white/45">
            SHIRO WEB STUDIO
          </p>

          <h1 className="palt text-display font-bold tracking-[-0.01em] text-white">
            <span className="inline-block">そのサイト、</span>
            <br />
            <span className="inline-block">機能してる？</span>
          </h1>

          <p className="mt-8 max-w-xl text-body text-white/65">
            {"デザイン・速度・集客まで、成果で応える正直なWeb制作スタジオ。初月1万円から、やること・かかる費用を全て開示して作ります。"}
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <マグネティック>
              <ボタン href="https://line.me/ti/p/Rh8EAGxDtu" トーン="ダーク">
                LINEで無料相談する
              </ボタン>
            </マグネティック>
            <ボタン href="#pricing" 種類="副" トーン="ダーク" 外部リンク={false}>
              料金を見る
            </ボタン>
          </div>

          {/* 信頼シグナル（CTA直下に1つだけ） */}
          <p className="mt-8 text-caption tracking-wider text-white/40">
            成果が出なければ継続不要。成果報酬は月3万円が上限です。
          </p>
        </div>

        {/* スクロールインジケーター */}
        <div className="absolute bottom-10 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2.5 md:flex">
          <span className="text-[10px] uppercase tracking-[0.4em] text-white/25">Scroll</span>
          <div className="hero-scroll-line h-14 w-px bg-gradient-to-b from-white/30 to-transparent" />
        </div>

        <style>{`
          .hero-scroll-line { animation: scrollLine 2s ease-in-out infinite; }
          @keyframes scrollLine {
            0%      { transform: scaleY(0); transform-origin: top; }
            50%     { transform: scaleY(1); transform-origin: top; }
            50.001% { transform: scaleY(1); transform-origin: bottom; }
            100%    { transform: scaleY(0); transform-origin: bottom; }
          }
          @media (prefers-reduced-motion: reduce) {
            .hero-scroll-line { animation: none; }
            .hero-wrapper { height: 100svh !important; }
          }
        `}</style>
      </section>
    </div>
  );
}
