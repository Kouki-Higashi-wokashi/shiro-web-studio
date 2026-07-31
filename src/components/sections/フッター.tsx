"use client";

export default function フッター() {
  return (
    <footer className="border-t border-white/10 bg-ink px-6 py-10 md:px-[clamp(24px,8vw,160px)]">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 text-caption tracking-wider text-white/40">
        <span className="uppercase tracking-[0.2em] text-white/60">SHIRO WEB STUDIO</span>
        <div className="flex gap-8">
          <a
            href="https://line.me/ti/p/Rh8EAGxDtu"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors duration-150 hover:text-white"
          >
            LINE
          </a>
          <a
            href="https://www.threads.net/"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors duration-150 hover:text-white"
          >
            Threads
          </a>
        </div>
        <span>© 2026 SHIRO WEB STUDIO</span>
      </div>
    </footer>
  );
}
