// GSAPモーション定数（出典: /業務/Webサイト作成支援/design-knowledge.md 第6章）
// アニメーションの数値はここからのみ取る。コンポーネント内で独自の値を発明しない。

export const モーション = {
  /** セクション入場の標準形（fade＋translateY20px・0.7秒・ease-out） */
  入場: { y: 20, duration: 0.7, ease: "power2.out" },
  /** 複数要素の時差入場間隔（秒） */
  入場スタガー: 0.08,
  /** 大見出しの行リビール（マスク下から・expo.out） */
  見出しリビール: { yPercent: 100, duration: 1.1, ease: "expo.out", stagger: 0.1 },
  /** ScrollTriggerの標準開始位置（要素が画面下から20%入った位置） */
  トリガー標準: "top 80%",
  /** scrubは数値指定（1秒の追従遅延）が滑らか */
  スクラブ: 1,
  /** sticky+scrub区間の上限（px）。これを超えるピン留めは作らない */
  ピン上限px: 1500,
} as const;

/** gsap.matchMedia用の共通条件 */
export const メディア条件 = {
  isDesktop: "(min-width: 768px)",
  isMobile: "(max-width: 767px)",
  reduceMotion: "(prefers-reduced-motion: reduce)",
  noPreference: "(prefers-reduced-motion: no-preference)",
} as const;
