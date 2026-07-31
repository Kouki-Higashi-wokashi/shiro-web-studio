@AGENTS.md

# CLAUDE.md（shiro-web-studio）

SHIRO WEB STUDIOの自社LP（ランディングページ）。
事業全体の方針・LP構成・デザイン方針は親プロジェクトの
/Users/koukihigashi/業務/Webサイト作成支援/CLAUDE.md を参照する。

## 技術スタック

- Next.js 16（App Router）+ React 19 + TypeScript
- Tailwind CSS v4
- GSAP / framer-motion / lenis（スクロールアニメーション）
- three.js
- Next.jsのバージョンが新しいため、コードを書く前に
  node_modules/next/dist/docs/ の該当ガイドを読む（AGENTS.md参照）

## デザインルール（必読）

- 原則とトークンの定義: /Users/koukihigashi/業務/Webサイト作成支援/design-knowledge.md
- 色・余白・角丸・タイポはsrc/app/globals.cssの@themeトークン由来のクラスのみ使う（インラインstyleでの色・サイズ指定禁止）
- 入場アニメはsrc/components/ui/リビール.tsx経由（セクション個別のGSAP入場コード禁止）
- アニメ数値はsrc/lib/モーション.tsの定数のみ
- ヒーローのh1・サブコピー・主CTAにdata-revealやopacity:0を付けない（LCP保護）
- cursor:none禁止・スクロールバー非表示禁止・絵文字禁止

## 開発コマンド

```bash
npm run dev     # 開発サーバー起動
npm run build   # 本番ビルド
npm run start   # 本番サーバー起動
```
