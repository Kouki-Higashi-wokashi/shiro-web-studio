import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "SHIRO WEB STUDIO — 正直なWeb制作",
  description: "成果が出なければほぼ払わなくていい。透明性と品質にこだわるWeb制作スタジオ。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" className={`${geist.variable} h-full antialiased`}>
      <body className="min-h-full bg-white text-neutral-900 font-sans">
        {children}
      </body>
    </html>
  );
}
