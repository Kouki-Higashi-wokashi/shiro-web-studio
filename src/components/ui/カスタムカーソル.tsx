"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

/**
 * カーソル追従リング（design-knowledge.md 6-6準拠）
 * OSカーソルは消さない（cursor:none禁止）。後ろをlerp追従する装飾リングのみ。
 * タッチ端末（pointer:coarse）とreduced-motionでは出さない。
 */
export default function カスタムカーソル() {
  const ringRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)");
    const noMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setEnabled(fine.matches && !noMotion.matches);
    update();
    fine.addEventListener("change", update);
    noMotion.addEventListener("change", update);
    return () => {
      fine.removeEventListener("change", update);
      noMotion.removeEventListener("change", update);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const ring = ringRef.current;
    if (!ring) return;

    // 初回mousemoveまでは非表示（左上に固定表示されるのを防ぐ）
    gsap.set(ring, { opacity: 0 });
    let shown = false;
    const onMove = (e: MouseEvent) => {
      if (!shown) {
        shown = true;
        gsap.set(ring, { x: e.clientX, y: e.clientY });
        gsap.to(ring, { opacity: 1, duration: 0.2 });
      }
      gsap.to(ring, { x: e.clientX, y: e.clientY, duration: 0.4, ease: "power2.out" });
    };
    // イベント委譲でリンク・ボタンのホバーを拾う（個別リスナーのcleanup漏れを防ぐ）
    const onOver = (e: MouseEvent) => {
      if ((e.target as HTMLElement).closest("a, button")) {
        gsap.to(ring, { scale: 1.8, opacity: 0.4, duration: 0.25, ease: "power2.out" });
      }
    };
    const onOut = (e: MouseEvent) => {
      if ((e.target as HTMLElement).closest("a, button")) {
        gsap.to(ring, { scale: 1, opacity: 1, duration: 0.25, ease: "power2.out" });
      }
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mouseover", onOver, { passive: true });
    window.addEventListener("mouseout", onOut, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
      window.removeEventListener("mouseout", onOut);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={ringRef}
      aria-hidden="true"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "36px",
        height: "36px",
        marginTop: "-18px",
        marginLeft: "-18px",
        border: "1px solid rgba(255,255,255,0.7)",
        borderRadius: "50%",
        pointerEvents: "none",
        zIndex: 9998,
        mixBlendMode: "difference",
      }}
    />
  );
}
