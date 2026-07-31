"use client";

import リビール from "@/components/ui/リビール";
import セクション見出し from "@/components/ui/セクション見出し";

const ステップ = [
  { 番号: "01", タイトル: "LINEで無料相談", 詳細: "15〜30分。費用・納期・内容、何でも聞いてください。" },
  { 番号: "02", タイトル: "サイト設計・提案", 詳細: "ターゲットと目的から逆算して設計します。" },
  { 番号: "03", タイトル: "制作", 詳細: "品質基準を守りながら、2〜3週間で納品。" },
  { 番号: "04", タイトル: "計測ツール設置", 詳細: "GA4・GTMを設置。クライアント用ダッシュボードを共有。" },
  { 番号: "05", タイトル: "成果連動へ移行", 詳細: "数字を見ながら成果フィープランへ。" },
];

export default function 制作フロー() {
  return (
    <section id="flow" className="bg-base-subtle px-6 py-section md:px-[clamp(24px,8vw,160px)]">
      <div className="mx-auto max-w-3xl">
        <セクション見出し ラベル="Flow" 見出し="依頼から納品まで" />

        {/* タイムラインレイアウト */}
        <div className="relative mt-16 pl-10 md:mt-24">
          {/* 縦ライン（静的表示） */}
          <div
            aria-hidden="true"
            className="absolute left-[11px] top-2 h-[calc(100%-16px)] w-px bg-line"
          />

          <リビール スタガー>
            {ステップ.map((step, i) => (
              <div key={i} className="relative pb-14 last:pb-0">
                {/* ドット */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[33px] top-1.5 h-2 w-2 rounded-full bg-ink"
                />

                {/* コンテンツ */}
                <span className="mb-2 block font-mono text-label tracking-wider text-disabled">
                  {step.番号}
                </span>
                <h3 className="palt mb-2 text-h3 font-bold text-ink">{step.タイトル}</h3>
                <p className="text-body text-secondary">{step.詳細}</p>
              </div>
            ))}
          </リビール>
        </div>
      </div>
    </section>
  );
}
