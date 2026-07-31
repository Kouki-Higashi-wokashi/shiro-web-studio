"use client";

import リビール from "@/components/ui/リビール";
import セクション見出し from "@/components/ui/セクション見出し";

const プラン = [
  {
    ラベル: "TRIAL",
    名前: "お試しプラン",
    価格: "1",
    単位: "万円〜",
    期間: "（初月のみ）",
    説明: "まず1ヶ月、実際のサイトで品質を体験してください。成果を感じてから続けるかを決めてください。",
    強調: false,
  },
  {
    ラベル: "STANDARD",
    名前: "継続プラン",
    価格: "5,000",
    単位: "円〜",
    期間: "/月 ＋ 成果報酬",
    説明: "月額管理費＋成果報酬のプランです。予約・問い合わせの増加に応じた成果報酬をいただきます。",
    強調: true,
  },
  {
    ラベル: "CUSTOM",
    名前: "カスタムプラン",
    価格: "要相談",
    単位: "",
    期間: "",
    説明: "成果報酬なしの固定料金プランや、ECサイト・予約システムなど複雑な要件にも対応します。",
    強調: false,
  },
];

export default function 料金() {
  return (
    <section id="pricing" className="bg-white px-6 py-section md:px-[clamp(24px,8vw,160px)]">
      <div className="mx-auto max-w-5xl">
        <セクション見出し ラベル="Pricing" 見出し="まず、試してみてください。" />

        <リビール className="mt-8">
          <div className="flex items-end gap-1">
            <span className="text-display font-bold leading-none tracking-tight text-ink">1</span>
            <span className="palt pb-2 text-h3 font-bold text-ink">万円〜</span>
          </div>
          <p className="mt-4 max-w-xl text-body text-secondary">
            他社は高額固定費＋成果の責任なし。SHIROは逆です。
          </p>
        </リビール>

        <リビール スタガー className="mt-16 grid grid-cols-1 gap-4 md:mt-24 md:grid-cols-3">
          {プラン.map((plan, i) => (
            <div
              key={i}
              className={`rounded-lg p-6 md:p-12 ${
                plan.強調 ? "bg-ink text-white" : "border border-line bg-white"
              }`}
            >
              <span
                className={`block text-label uppercase tracking-[0.25em] ${
                  plan.強調 ? "text-white/40" : "text-disabled"
                }`}
              >
                {plan.ラベル}
              </span>
              <span
                className={`mt-2 block text-caption font-semibold ${
                  plan.強調 ? "text-white/70" : "text-secondary"
                }`}
              >
                {plan.名前}
              </span>

              {plan.価格 === "要相談" ? (
                <div className="mt-6">
                  <span
                    className={`palt text-h1 font-bold leading-none ${
                      plan.強調 ? "text-white" : "text-ink"
                    }`}
                  >
                    要相談
                  </span>
                </div>
              ) : (
                <div className="mt-6">
                  <div className="flex items-end gap-1.5">
                    <span
                      className={`text-h1 font-bold leading-none tracking-tight ${
                        plan.強調 ? "text-white" : "text-ink"
                      }`}
                    >
                      {plan.価格}
                    </span>
                    <span
                      className={`palt pb-1 text-body font-bold ${
                        plan.強調 ? "text-white/80" : "text-secondary"
                      }`}
                    >
                      {plan.単位}
                    </span>
                  </div>
                  {plan.期間 && (
                    <p
                      className={`mt-1 text-caption ${
                        plan.強調 ? "text-white/40" : "text-disabled"
                      }`}
                    >
                      {plan.期間}
                    </p>
                  )}
                </div>
              )}

              <p
                className={`mt-6 text-caption ${
                  plan.強調 ? "text-white/60" : "text-secondary"
                }`}
              >
                {plan.説明}
              </p>
            </div>
          ))}
        </リビール>
      </div>
    </section>
  );
}
