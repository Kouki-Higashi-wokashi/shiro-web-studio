import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "SHIRO WEB STUDIO — 正直なWeb制作";

// OGP画像（LINE・SNSでURLを共有したときのカード）
// 日本語フォントの埋め込みを避けるため英字構成にしている
export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "#0a0a0a",
          color: "#ffffff",
          fontFamily: "Helvetica, Arial, sans-serif",
        }}
      >
        <div
          style={{
            fontSize: 24,
            letterSpacing: "0.5em",
            color: "rgba(255,255,255,0.45)",
            marginBottom: 40,
          }}
        >
          HONEST WEB STUDIO
        </div>
        <div
          style={{
            fontSize: 96,
            fontWeight: 700,
            letterSpacing: "-0.02em",
            display: "flex",
          }}
        >
          SHIRO
        </div>
        <div
          style={{
            fontSize: 96,
            fontWeight: 700,
            letterSpacing: "-0.02em",
            display: "flex",
          }}
        >
          WEB STUDIO
        </div>
        <div
          style={{
            marginTop: 48,
            width: 80,
            height: 2,
            background: "rgba(255,255,255,0.4)",
          }}
        />
      </div>
    ),
    { ...size }
  );
}
