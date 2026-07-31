"use client";

import リビール from "@/components/ui/リビール";
import セクション見出し from "@/components/ui/セクション見出し";

const サービス = [
  {
    番号: "01",
    タイトル: "制作",
    サブ: "ヒアリングから公開まで全部やります",
    内容: [
      "お店の強み・ターゲット・競合をヒアリング",
      "デザイン・コーディング・ドメイン取得・公開まで一貫対応",
      "スマホ対応・表示速度最適化・SSL標準装備",
      "Googleビジネスプロフィール設定サポート",
    ],
  },
  {
    番号: "02",
    タイトル: "運用",
    サブ: "LINEで連絡するだけ。あとはSHIROが動きます",
    内容: [
      "変更・更新はLINEで一言送るだけでOK",
      "受付から48時間以内に反映・完了報告",
      "月2回までの軽微な変更は月額費用に含む",
      "写真差し替え・営業時間変更・お知らせ追加など",
    ],
  },
  {
    番号: "03",
    タイトル: "計測・改善",
    サブ: "数字で成果を証明します",
    内容: [
      "Google アナリティクス4 設置・設定",
      "月次レポートで訪問数・予約数・問い合わせ数を共有",
      "成果が見えるクライアント向けダッシュボード提供",
      "データをもとに改善提案（SEO・導線修正など）",
    ],
  },
];

export default function サービス詳細() {
  return (
    <section id="service" className="bg-base-subtle px-6 py-section md:px-[clamp(24px,8vw,160px)]">
      <div className="mx-auto max-w-5xl">
        <セクション見出し
          ラベル="Services"
          見出し="やることを、全部開示します。"
          サブ="何にいくらかかるのか。何をやってもらえるのか。最初に全部わかる状態で始めてください。"
        />

        <リビール スタガー className="mt-16 grid grid-cols-1 gap-6 md:mt-24 md:grid-cols-3">
          {サービス.map((s, i) => (
            <div key={i} className="rounded-lg border border-line bg-white p-8 md:p-12">
              <p className="text-label uppercase tracking-[0.25em] text-disabled">{s.番号}</p>
              <h3 className="palt mt-6 text-h3 font-bold text-ink">{s.タイトル}</h3>
              <p className="mt-3 text-caption text-muted">{s.サブ}</p>
              <ul className="mt-8 flex flex-col gap-3">
                {s.内容.map((line, j) => (
                  <li key={j} className="flex items-start gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-ink"
                    />
                    <span className="text-caption text-secondary">{line}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </リビール>
      </div>
    </section>
  );
}
