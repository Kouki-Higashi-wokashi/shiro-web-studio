import ヒーロー from "@/components/sections/ヒーロー";
import 問題提起 from "@/components/sections/問題提起";
import SHIROの約束 from "@/components/sections/SHIROの約束";
import 信用 from "@/components/sections/信用";
import サービス詳細 from "@/components/sections/サービス詳細";
import 料金 from "@/components/sections/料金";
import 制作フロー from "@/components/sections/制作フロー";
import 制作例 from "@/components/sections/制作例";
import FAQ from "@/components/sections/FAQ";
import 映像スクロール from "@/components/sections/映像スクロール";
import 最終CTA from "@/components/sections/最終CTA";
import フッター from "@/components/sections/フッター";
import { カーソルProvider } from "@/components/ui/カーソル";
import マーキー from "@/components/ui/マーキー";
import スムーススクロール from "@/components/ui/スムーススクロール";
import ナビゲーション from "@/components/ui/ナビゲーション";

// セクション順序はLP定石（design-knowledge.md第8章）:
// 結論 → 問題提起 → 解決策 → 証拠（制作例・信用）→ 価格 → フロー → FAQ → クロージング
export default function Page() {
  return (
    <スムーススクロール>
      <カーソルProvider>
      <ナビゲーション />
      <main>
        <ヒーロー />
        <マーキー dark />
        <問題提起 />
        <SHIROの約束 />
        <サービス詳細 />
        <制作例 />
        <信用 />
        <料金 />
        <制作フロー />
        <FAQ />
        <マーキー />
        <映像スクロール />
        <最終CTA />
        <フッター />
      </main>
      </カーソルProvider>
    </スムーススクロール>
  );
}
