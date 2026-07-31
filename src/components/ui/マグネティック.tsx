"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

/**
 * マグネティック効果（design-knowledge.md 12-5準拠）
 * ポインタが吸着半径に入ると子要素が距離×強度だけ追従し、離れるとelasticで弾んで戻る。
 * boundsはキャッシュしscroll/resizeでのみ更新（mousemoveでのrect取得はレイアウト強制同期）。
 * タッチ端末・reduced-motionではリスナーを登録しない。
 */
export default function マグネティック({
  children,
  強度 = 0.35,
  className = "",
}: {
  children: React.ReactNode;
  強度?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fine = window.matchMedia("(pointer: fine) and (any-hover: hover)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!fine.matches || reduce.matches) return;

    const xTo = gsap.quickTo(el, "x", { duration: 1, ease: "elastic.out(1, 0.3)" });
    const yTo = gsap.quickTo(el, "y", { duration: 1, ease: "elastic.out(1, 0.3)" });

    let rect = el.getBoundingClientRect();
    let radius = Math.max(rect.width, rect.height) / 2 + 60;
    const updateRect = () => {
      rect = el.getBoundingClientRect();
      radius = Math.max(rect.width, rect.height) / 2 + 60;
    };

    const onMove = (e: PointerEvent) => {
      const dx = e.clientX - (rect.left + rect.width / 2);
      const dy = e.clientY - (rect.top + rect.height / 2);
      if (Math.hypot(dx, dy) < radius) {
        xTo(dx * 強度);
        yTo(dy * 強度);
      } else {
        xTo(0);
        yTo(0);
      }
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", updateRect, { passive: true });
    window.addEventListener("resize", updateRect);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", updateRect);
      window.removeEventListener("resize", updateRect);
    };
  }, [強度]);

  return (
    <div ref={ref} className={`inline-block will-change-transform ${className}`}>
      {children}
    </div>
  );
}
