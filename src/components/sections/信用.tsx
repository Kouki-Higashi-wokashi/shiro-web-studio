"use client";

import リビール from "@/components/ui/リビール";

/**
 * 信用（Founder）セクション
 * 写真・SNSリンク・経歴は実データ差し替え待ちの仮プレースホルダー（PHOTO表記とhref="#"で明示）。
 */
export default function 信用() {
  return (
    <section className="bg-ink px-6 py-section text-white md:px-[clamp(24px,8vw,160px)]">
      <div className="mx-auto max-w-5xl">
        <リビール>
          <p className="mb-6 text-label uppercase tracking-[0.25em] text-white/40">Founder</p>
        </リビール>

        <div className="grid grid-cols-1 items-start gap-12 md:grid-cols-2 md:gap-20">
          {/* 左：プロフィール */}
          <リビール>
            {/* 顔写真プレースホルダー（実写真差し替え待ち） */}
            <div className="mb-8 flex aspect-[4/3] w-full items-center justify-center rounded-md bg-card-dark">
              <p className="text-caption tracking-[0.1em] text-white/20">PHOTO</p>
            </div>
            <p className="palt text-h3 font-bold tracking-tight">東 煌輝</p>
            <p className="mt-1.5 text-caption tracking-wide text-white/40">SHIRO WEB STUDIO 代表</p>
            <div className="mt-7 flex flex-wrap gap-3">
              {["LINE", "Instagram", "Threads"].map((sns) => (
                // 実URL差し替え待ちの仮リンク
                <a
                  key={sns}
                  href="#"
                  className="rounded-full border border-white/15 px-4.5 py-2 text-caption text-white/50 transition-colors duration-150 hover:border-white/50 hover:text-white"
                >
                  {sns}
                </a>
              ))}
            </div>
          </リビール>

          {/* 右：メッセージ */}
          <リビール 遅延={0.15}>
            <h2 className="palt text-h2 font-bold tracking-tight text-balance">
              「つくって終わり」の業者とは、根本的に違います。
            </h2>
            <p className="mt-8 text-body text-white/55">
              Webサイトは公開してからが本番です。更新されないサイト、成果を計測しないサイト、高い費用だけ取り続ける業者。そういう構造を変えたくてSHIROを始めました。
            </p>
            <p className="mt-6 text-body text-white/55">
              成果が出なければ継続しなくていい。LINEで気軽に相談できる距離感。全工程を透明にする。これがSHIROの約束です。
            </p>
            <div className="mt-10 border-t border-white/10 pt-8">
              <p className="text-label uppercase tracking-[0.15em] text-white/30">Contact</p>
              <p className="mt-4 text-caption text-white/50">
                お問い合わせはLINEまたはメールにて受け付けています。
              </p>
            </div>
          </リビール>
        </div>
      </div>
    </section>
  );
}
