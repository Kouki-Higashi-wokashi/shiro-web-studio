"use client";

import リビール from "@/components/ui/リビール";
import セクション見出し from "@/components/ui/セクション見出し";

const 約束 = [
  { 番号: "01", タイトル: "品質", 説明: "使い勝手とセキュリティに妥協しない。遅い・壊れる・危ないサイトは絶対に作らない。" },
  { 番号: "02", タイトル: "透明性", 説明: "何をやったか、何の効果があったかを全て共有。ブラックボックスにしない。" },
  { 番号: "03", タイトル: "成果連動", 説明: "成果が出なければほぼ払わなくていい。あなたの利益が増えた分だけいただく。" },
  { 番号: "04", タイトル: "対話", 説明: "一方的に作って終わりにしない。理想のイメージを対話で引き出し、完成まで伴走します。" },
];

export default function SHIROの約束() {
  return (
    <section className="bg-ink px-6 py-section text-white md:px-[clamp(24px,8vw,160px)]">
      <div className="mx-auto max-w-5xl">
        <セクション見出し
          ラベル="Promise"
          見出し={
            <>
              SHIROは、
              <br />
              4つのことを約束します。
            </>
          }
          トーン="ダーク"
        />

        <リビール スタガー className="mt-16 flex flex-col md:mt-24">
          {約束.map((item, i) => (
            <div
              key={i}
              className="group relative overflow-hidden border-b border-white/10 py-12 transition-colors duration-200 hover:border-white/30 md:py-14"
            >
              {/* 背景の大きい番号 */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 select-none text-[clamp(80px,12vw,160px)] font-bold leading-none tracking-tighter text-white/[0.06]"
              >
                {item.番号}
              </span>

              <div className="relative z-10 max-w-xl">
                <h3 className="palt text-h3 font-bold tracking-tight">{item.タイトル}</h3>
                <p className="mt-4 text-body text-white/55">{item.説明}</p>
              </div>
            </div>
          ))}
        </リビール>
      </div>
    </section>
  );
}
