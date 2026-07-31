"use client";

import リビール from "@/components/ui/リビール";
import ボタン from "@/components/ui/ボタン";
import マグネティック from "@/components/ui/マグネティック";

export default function 最終CTA() {
  return (
    <section className="relative overflow-hidden bg-ink px-6 py-[clamp(10rem,8rem+8vw,16rem)] text-center text-white md:px-[clamp(24px,8vw,160px)]">
      {/* パルスグロー（装飾の常時アニメはCTA1箇所のみ・周期4s） */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="cta-pulse h-[600px] w-[600px] rounded-full" />
      </div>

      <div className="relative z-10 mx-auto max-w-3xl">
        <リビール>
          <p className="mb-10 text-label uppercase tracking-[0.5em] text-white/25">Contact</p>
          <h2 className="palt text-h1 font-bold tracking-tight text-balance">
            まず、
            <br />
            聞くだけでも。
          </h2>
          <p className="mt-8 text-body text-white/45">
            費用・納期・内容、何でもお気軽にどうぞ。
          </p>
          <div className="mt-12 flex justify-center">
            <マグネティック>
              <ボタン href="https://line.me/ti/p/Rh8EAGxDtu" トーン="ダーク">
                LINEで無料相談する
              </ボタン>
            </マグネティック>
          </div>
        </リビール>
      </div>

      <style>{`
        .cta-pulse {
          background: radial-gradient(circle, rgba(255,255,255,0.12) 0%, transparent 70%);
          animation: ctaPulse 4s ease-in-out infinite;
        }
        @keyframes ctaPulse {
          0%, 100% { opacity: 0.08; transform: scale(1); }
          50%       { opacity: 0.18; transform: scale(1.25); }
        }
        @media (prefers-reduced-motion: reduce) {
          .cta-pulse { animation: none; }
        }
      `}</style>
    </section>
  );
}
