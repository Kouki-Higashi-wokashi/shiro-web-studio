"use client";

/**
 * CTAボタン（design-knowledge.md 3-2・1-5準拠）
 * 主: 反転塗り（ライト面=黒塗り・ダーク面=白塗り）。ページ内で最高コントラストを独占する。
 * 副: ゴースト（1pxボーダーのみ）。
 * 実寸: 高さ48px・フォント15px・横padding28px（44px以上のタップ標的）。
 */
export default function ボタン({
  href,
  children,
  種類 = "主",
  トーン = "ライト",
  外部リンク = true,
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  種類?: "主" | "副";
  トーン?: "ライト" | "ダーク";
  外部リンク?: boolean;
  className?: string;
}) {
  const 共通 =
    "inline-flex h-12 items-center justify-center gap-2.5 rounded-full px-7 text-[15px] font-medium tracking-wide transition-[background-color,color,border-color,transform] duration-150 ease-out active:scale-[0.98]";

  const 見た目 =
    種類 === "主"
      ? トーン === "ライト"
        ? "bg-ink text-white hover:bg-card-dark"
        : "bg-white text-ink hover:bg-ink-inverse"
      : トーン === "ライト"
        ? "border border-line-hover text-ink hover:border-ink hover:bg-hover-bg"
        : "border border-white/30 text-white/90 hover:border-white/70 hover:bg-white/10";

  return (
    <a
      href={href}
      {...(外部リンク ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      // 主CTAはカーソル体系のhover-cta状態を発火させる（design-knowledge.md 12-2）
      {...(種類 === "主" ? { "data-cursor": "hover-cta" } : {})}
      className={`${共通} ${見た目} ${className}`}
    >
      {children}
      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
        <path d="M1 11L11 1M11 1H4M11 1V8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    </a>
  );
}
