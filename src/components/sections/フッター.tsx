"use client";

export default function フッター() {
  return (
    <footer style={{
      padding: "40px clamp(24px, 8vw, 160px)",
      background: "#0a0a0a",
      borderTop: "1px solid #1a1a1a",
    }}>
      <div style={{
        maxWidth: "1200px",
        margin: "0 auto",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
        gap: "16px",
        color: "#444",
        fontSize: "12px",
        letterSpacing: "0.05em",
      }}>
        <span style={{ letterSpacing: "0.2em", textTransform: "uppercase" }}>SHIRO WEB STUDIO</span>
        <div style={{ display: "flex", gap: "32px" }}>
          <a href="https://line.me/ti/p/Rh8EAGxDtu" target="_blank" rel="noopener noreferrer"
            style={{ color: "#444", textDecoration: "none", transition: "color 0.2s" }}
            onMouseEnter={(e) => { e.currentTarget.style.color = "#fff"; }}
            onMouseLeave={(e) => { e.currentTarget.style.color = "#444"; }}>
            LINE
          </a>
          <a href="https://www.threads.net/" target="_blank" rel="noopener noreferrer"
            style={{ color: "#444", textDecoration: "none", transition: "color 0.2s" }}
            onMouseEnter={(e) => { e.currentTarget.style.color = "#fff"; }}
            onMouseLeave={(e) => { e.currentTarget.style.color = "#444"; }}>
            Threads
          </a>
        </div>
        <span>© 2026 SHIRO WEB STUDIO</span>
      </div>
    </footer>
  );
}
