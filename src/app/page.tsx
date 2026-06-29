import ヒーロー from "@/components/sections/ヒーロー";
import 問題提起 from "@/components/sections/問題提起";
import SHIROの約束 from "@/components/sections/SHIROの約束";
import 料金 from "@/components/sections/料金";
import 制作フロー from "@/components/sections/制作フロー";
import FAQ from "@/components/sections/FAQ";
import 最終CTA from "@/components/sections/最終CTA";
import フッター from "@/components/sections/フッター";
import カスタムカーソル from "@/components/ui/カスタムカーソル";
import マーキー from "@/components/ui/マーキー";
import スムーススクロール from "@/components/ui/スムーススクロール";

export default function Page() {
  return (
    <スムーススクロール>
      <カスタムカーソル />
      <main style={{ cursor: "none" }}>
        <ヒーロー />
        <マーキー dark />
        <問題提起 />
        <マーキー />
        <SHIROの約束 />
        <料金 />
        <制作フロー />
        <FAQ />
        <最終CTA />
        <フッター />
      </main>
    </スムーススクロール>
  );
}
