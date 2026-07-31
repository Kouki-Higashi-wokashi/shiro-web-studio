"use client";

import { useState, useRef, useEffect } from "react";
import { gsap } from "gsap";
import リビール from "@/components/ui/リビール";
import セクション見出し from "@/components/ui/セクション見出し";

const questions = [
  { q: "実績がないのに大丈夫ですか？", a: "初月は超低価格のお試しプランをご用意しています。まずサイトの品質を実際に見て判断してください。本サイト自体がSHIROの制作品質です。" },
  { q: "内容を変更・更新したいときはどうすればいいですか？", a: "LINEで一言送ってください。「営業時間が変わった」「この写真に差し替えたい」「お知らせを載せたい」など、どんな内容でもOKです。受付から48時間以内に反映し、完了をご報告します。月2回までの軽微な変更は月額費用に含まれています。" },
  { q: "初月のお試し後、強制継続になりますか？", a: "なりません。継続するかどうかはお客様が決めてください。成果が出なければ継続する理由がない、という設計です。" },
  { q: "どんな業種に対応していますか？", a: "個人店舗・小規模事業者であれば業種は問いません。飲食店・旅館・工務店・美容院など幅広く対応しています。まずご相談ください。" },
  { q: "月額費用には何が含まれますか？", a: "ホスティング・ドメイン管理・SSL証明書・月2回までの更新対応・Googleアナリティクス月次レポートが含まれます。サーバー代や更新作業を別途請求することはありません。" },
  { q: "スマホ対応はされていますか？", a: "全サイト標準でスマホ対応（レスポンシブデザイン）です。スマホからのアクセスが多い業種こそ、表示速度と使いやすさにこだわっています。" },
  { q: "成果フィーの上限はありますか？", a: "上限は月3万円です。成果が上限を超えた場合も追加請求はしません。" },
];

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  const bodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!bodyRef.current) return;
    gsap.to(bodyRef.current, {
      height: open ? "auto" : 0,
      opacity: open ? 1 : 0,
      duration: 0.4,
      ease: "power2.inOut",
    });
  }, [open]);

  return (
    <div className="border-b border-line">
      <button
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className="flex w-full cursor-pointer items-center justify-between gap-6 py-7 text-left"
      >
        <span className="text-body font-medium text-ink">{q}</span>
        <span aria-hidden="true" className="shrink-0 text-h3 leading-none text-disabled">
          {open ? "−" : "+"}
        </span>
      </button>
      <div ref={bodyRef} className="h-0 overflow-hidden opacity-0">
        <p className="pb-7 text-body text-secondary">{a}</p>
      </div>
    </div>
  );
}

export default function FAQ() {
  return (
    <section id="faq" className="bg-white px-6 py-section md:px-[clamp(24px,8vw,160px)]">
      <div className="mx-auto max-w-3xl">
        <セクション見出し ラベル="FAQ" 見出し="よくある質問" />
        <リビール スタガー className="mt-16 md:mt-24">
          {questions.map((item, i) => (
            <FaqItem key={i} q={item.q} a={item.a} />
          ))}
        </リビール>
      </div>
    </section>
  );
}
