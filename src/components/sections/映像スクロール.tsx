"use client";

import { useEffect, useRef, useState } from "react";

/**
 * フルスクリーン映像セクション（design-knowledge.md 7-4・6-7準拠）
 * poster画像でLCPを確定させ、reduced-motion時は自動再生しない。
 * 自動ループには一時停止ボタンを常設（WCAG2.2.2）。
 */
export default function 映像スクロール() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      video.pause();
      setPlaying(false);
    }
  }, []);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play();
      setPlaying(true);
    } else {
      video.pause();
      setPlaying(false);
    }
  };

  return (
    <section className="relative h-svh overflow-hidden bg-black">
      <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        poster="/videos/particles-poster.jpg"
        className="absolute inset-0 h-full w-full object-cover"
        src="/videos/particles.mp4"
      />

      {/* 暗幕オーバーレイ */}
      <div aria-hidden="true" className="absolute inset-0 bg-black/40" />

      {/* テキスト */}
      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-6">
        <p className="mb-7 text-label uppercase tracking-[0.4em] text-white/45">
          SHIRO WEB STUDIO
        </p>
        <h2 className="palt max-w-3xl text-center text-h1 font-bold tracking-tight text-white text-balance">
          技術で、誠実さを証明する。
        </h2>
      </div>

      {/* 一時停止ボタン（WCAG2.2.2） */}
      <button
        onClick={togglePlay}
        aria-label={playing ? "映像を一時停止する" : "映像を再生する"}
        className="absolute bottom-6 right-6 flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-black/30 text-white/70 backdrop-blur-sm transition-colors duration-150 hover:border-white/60 hover:text-white"
      >
        {playing ? (
          <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">
            <rect x="2" y="1" width="3" height="10" rx="1" />
            <rect x="7" y="1" width="3" height="10" rx="1" />
          </svg>
        ) : (
          <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">
            <path d="M3 1.5v9l7-4.5-7-4.5z" />
          </svg>
        )}
      </button>
    </section>
  );
}
