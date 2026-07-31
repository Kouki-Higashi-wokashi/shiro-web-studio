"use client";

import リビール from "@/components/ui/リビール";
import セクション見出し from "@/components/ui/セクション見出し";

/**
 * 問題提起（旧ヒーローのエラーウィンドウ演出をここに移設）
 * 4つの悩みをエラーウィンドウ型カードで見せる。モノトーン・絵文字なし。
 */
const 悩みリスト = [
  {
    タイトル: "集客エラー",
    コード: "ERROR: NO_CONVERSION",
    本文: "サイトを作ったのに、\n集客が全然変わらない",
    詳細: "先月の新規問い合わせ:0件",
  },
  {
    タイトル: "サポート応答なし",
    コード: "ERROR: NO_REPLY",
    本文: "何をすれば改善するか、\n誰も教えてくれない",
    詳細: "保守業者からの提案:0件",
  },
  {
    タイトル: "費用過剰アラート",
    コード: "ERROR: OVERPAYMENT",
    本文: "成果が出ていないのに、\n月額費用が高すぎる",
    詳細: "支払いと効果が釣り合っていません",
  },
  {
    タイトル: "ページが見つかりません",
    コード: "ERROR: 404_NOT_FOUND",
    本文: "そもそもサイトがなく、\n競合に負けている",
    詳細: "検索しても出てくるのは競合だけ",
  },
];

export default function 問題提起() {
  return (
    <section className="bg-white px-6 py-section md:px-[clamp(24px,8vw,160px)]">
      <div className="mx-auto max-w-5xl">
        <セクション見出し
          ラベル="Problem"
          見出し={
            <>
              こんな悩み、
              <br />
              ありませんか？
            </>
          }
        />

        <リビール スタガー className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-2 md:mt-24">
          {悩みリスト.map((item, i) => (
            <div
              key={i}
              className="group overflow-hidden rounded-md border border-line bg-white shadow-sm transition-[transform,box-shadow,border-color] duration-200 ease-out hover:-translate-y-1 hover:border-line-hover hover:shadow-md"
            >
              {/* ウィンドウのタイトルバー */}
              <div className="flex items-center gap-2 border-b border-line bg-base-subtle px-4 py-2.5">
                <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-line-hover" />
                <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-line" />
                <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-line" />
                <span className="flex-1 text-center text-[11px] font-medium tracking-wide text-muted">
                  {item.タイトル}
                </span>
              </div>
              {/* ウィンドウの中身 */}
              <div className="flex min-h-44 flex-col justify-between p-6 md:p-8">
                <p className="font-mono text-[11px] tracking-wider text-disabled">{item.コード}</p>
                <div className="mt-6">
                  <p className="palt whitespace-pre-line text-h3 font-bold text-ink">
                    {item.本文}
                  </p>
                  <p className="mt-3 text-caption text-muted">{item.詳細}</p>
                </div>
              </div>
            </div>
          ))}
        </リビール>
      </div>
    </section>
  );
}
