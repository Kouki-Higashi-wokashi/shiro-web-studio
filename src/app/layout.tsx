import type { Metadata } from "next";
import { Geist, Noto_Sans_JP } from "next/font/google";
import "./globals.css";
import 開幕演出 from "@/components/ui/開幕演出";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
  display: "swap",
});

const notoSansJp = Noto_Sans_JP({
  variable: "--font-noto-jp",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://shiro-web-studio.vercel.app"),
  title: "SHIRO WEB STUDIO — 正直なWeb制作",
  description:
    "初月1万円から。成果が出なければほぼ払わなくていい、成果連動型のWeb制作スタジオ。制作・運用・計測まで全て透明に開示します。",
  openGraph: {
    title: "SHIRO WEB STUDIO — 正直なWeb制作",
    description:
      "初月1万円から。成果が出なければほぼ払わなくていい、成果連動型のWeb制作スタジオ。",
    url: "https://shiro-web-studio.vercel.app",
    siteName: "SHIRO WEB STUDIO",
    locale: "ja_JP",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "SHIRO WEB STUDIO — 正直なWeb制作",
    description:
      "初月1万円から。成果が出なければほぼ払わなくていい、成果連動型のWeb制作スタジオ。",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" className={`${geist.variable} ${notoSansJp.variable} h-full antialiased`}>
      <body className="min-h-full bg-white font-sans">
        {/* JS無効環境ではリビール対象・開幕演出を即表示する（FOUC対策の逃げ道） */}
        <noscript>
          <style>{`[data-reveal]{visibility:visible !important} #開幕演出{display:none !important}`}</style>
        </noscript>
        <div id="開幕演出">
          <開幕演出 />
        </div>
        {children}
      </body>
    </html>
  );
}
