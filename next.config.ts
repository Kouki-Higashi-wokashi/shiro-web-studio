import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";

// セキュリティヘッダー一式（制作テンプレート/セキュリティチェックリスト.md セクション5・選択肢A）
// 静的サイト向けCSP（Next.js公式の"Without Nonces"パターン準拠）。
// GA・GTM等の外部スクリプトを導入する場合はscript-src/connect-src/img-srcに
// そのドメインを追加する（ユーザーに使用ツールを確認してから）。
const cspHeader = `
  default-src 'self';
  script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""};
  style-src 'self' 'unsafe-inline';
  img-src 'self' blob: data:;
  font-src 'self';
  object-src 'none';
  base-uri 'self';
  form-action 'self';
  frame-ancestors 'none';
  upgrade-insecure-requests;
`;

const securityHeaders = [
  {
    key: "Content-Security-Policy",
    value: cspHeader.replace(/\n/g, "").replace(/\s{2,}/g, " ").trim(),
  },
  {
    // HTTPS強制。2年・サブドメイン込み。preloadはhstspreload.org登録の意思確認後に付ける
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains",
  },
  {
    key: "X-Frame-Options",
    value: "DENY",
  },
  {
    key: "X-Content-Type-Options",
    value: "nosniff",
  },
  {
    key: "Referrer-Policy",
    value: "strict-origin-when-cross-origin",
  },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), browsing-topics=()",
  },
];

const nextConfig: NextConfig = {
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: securityHeaders,
      },
    ];
  },
};

export default nextConfig;
