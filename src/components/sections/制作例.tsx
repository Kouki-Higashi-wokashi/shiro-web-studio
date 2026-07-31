"use client";

import リビール from "@/components/ui/リビール";
import セクション見出し from "@/components/ui/セクション見出し";

const 実績 = [
  {
    種別: "自社サイト",
    業種: "Web制作会社",
    名前: "SHIRO WEB STUDIO",
    説明: "本サイトがSHIROの制作品質です。デザイン・アニメーション・パフォーマンス全てご確認ください。",
    タグ: ["Next.js", "GSAP", "Vercel"],
    リンク: "https://shiro-web-studio.vercel.app",
    状態: "公開中",
  },
];

export default function 制作例() {
  return (
    <section id="works" className="bg-white px-6 py-section md:px-[clamp(24px,8vw,160px)]">
      <div className="mx-auto max-w-5xl">
        <セクション見出し
          ラベル="Works"
          見出し="実際に見てください。"
          サブ="実績の数より、品質で判断してください。"
        />

        <リビール スタガー className="mt-16 flex flex-col gap-6 md:mt-24">
          {実績.map((work, i) => (
            <div
              key={i}
              className="grid grid-cols-1 items-center gap-8 rounded-lg border border-line p-8 md:grid-cols-[1fr_auto] md:p-12"
            >
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <span
                    className={`rounded-full px-3 py-1 text-label uppercase tracking-[0.2em] ${
                      i === 0 ? "bg-ink text-white" : "bg-hover-bg text-muted"
                    }`}
                  >
                    {work.種別}
                  </span>
                  <span className="text-caption text-disabled">{work.業種}</span>
                </div>
                <h3 className="palt mt-4 text-h3 font-bold text-ink">{work.名前}</h3>
                <p className="mt-3 text-caption text-muted">{work.説明}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {work.タグ.map((tag, j) => (
                    <span
                      key={j}
                      className="rounded-full border border-line bg-base-subtle px-3 py-1 text-caption text-muted"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <div className="text-right">
                {work.リンク ? (
                  <a
                    href={work.リンク}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-ink px-6 py-3 text-caption font-semibold text-ink transition-[transform,box-shadow,border-color,background-color,color] duration-200 hover:bg-ink hover:text-white"
                  >
                    サイトを見る →
                  </a>
                ) : (
                  <span className="inline-block rounded-full border border-line px-6 py-3 text-caption text-disabled">
                    {work.状態}
                  </span>
                )}
              </div>
            </div>
          ))}
        </リビール>
      </div>
    </section>
  );
}
