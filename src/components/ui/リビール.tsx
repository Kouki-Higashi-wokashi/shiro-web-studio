"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { モーション, メディア条件 } from "@/lib/モーション";

gsap.registerPlugin(ScrollTrigger);

/**
 * 標準入場リビール。
 * FOUC対策: globals.cssの[data-reveal]{visibility:hidden}が初期状態を持ち、
 * GSAPのautoAlphaで一方向に表示する（useEffectで隠すパターンは禁止）。
 * LCP要素（ヒーローのh1・サブコピー・主CTA）には使わないこと。
 *
 * スタガー: trueにすると直下の子要素を0.08秒間隔で時差入場させる。
 */
export default function リビール({
  children,
  className,
  遅延 = 0,
  スタガー = false,
}: {
  children: React.ReactNode;
  className?: string;
  遅延?: number;
  スタガー?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const mm = gsap.matchMedia();
    mm.add(
      {
        reduceMotion: メディア条件.reduceMotion,
        noPreference: メディア条件.noPreference,
      },
      (ctx) => {
        if (ctx.conditions?.reduceMotion) {
          gsap.set(el, { visibility: "visible" });
          return;
        }

        if (スタガー) {
          const targets = Array.from(el.children);
          gsap.set(el, { visibility: "visible" });
          gsap.fromTo(
            targets,
            { autoAlpha: 0, y: モーション.入場.y },
            {
              autoAlpha: 1,
              y: 0,
              duration: モーション.入場.duration,
              ease: モーション.入場.ease,
              stagger: モーション.入場スタガー,
              delay: 遅延,
              scrollTrigger: {
                trigger: el,
                start: モーション.トリガー標準,
                toggleActions: "play none none none",
              },
            }
          );
        } else {
          gsap.fromTo(
            el,
            { autoAlpha: 0, y: モーション.入場.y },
            {
              autoAlpha: 1,
              y: 0,
              duration: モーション.入場.duration,
              ease: モーション.入場.ease,
              delay: 遅延,
              scrollTrigger: {
                trigger: el,
                start: モーション.トリガー標準,
                toggleActions: "play none none none",
              },
            }
          );
        }
      }
    );

    return () => mm.revert();
  }, [遅延, スタガー]);

  return (
    <div ref={ref} data-reveal className={className}>
      {children}
    </div>
  );
}
