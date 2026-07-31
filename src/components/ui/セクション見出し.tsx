"use client";

import リビール from "@/components/ui/リビール";

/**
 * セクション見出しの標準形（英字ラベル→h2→サブコピー）。
 * 余白・タイポはトークン準拠。全セクションでこれを使い、独自見出しを作らない。
 */
export default function セクション見出し({
  ラベル,
  見出し,
  サブ,
  トーン = "ライト",
  id,
}: {
  ラベル: string;
  見出し: React.ReactNode;
  サブ?: string;
  トーン?: "ライト" | "ダーク";
  id?: string;
}) {
  const ラベル色 = トーン === "ライト" ? "text-muted" : "text-white/40";
  const 見出し色 = トーン === "ライト" ? "text-ink" : "text-white";
  const サブ色 = トーン === "ライト" ? "text-secondary" : "text-white/60";

  return (
    <リビール>
      <p
        id={id}
        className={`mb-6 font-sans text-label uppercase tracking-[0.25em] ${ラベル色}`}
      >
        {ラベル}
      </p>
      <h2 className={`palt text-h2 font-bold tracking-tight text-balance ${見出し色}`}>
        {見出し}
      </h2>
      {サブ && (
        <p className={`mt-4 max-w-xl text-body ${サブ色}`}>{サブ}</p>
      )}
    </リビール>
  );
}
