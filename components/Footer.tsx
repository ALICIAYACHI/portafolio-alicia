"use client";
import { useApp } from "./Providers";

export default function Footer() {
  const { tr } = useApp();

  return (
    <footer className="border-t border-[var(--border)] py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-sm text-[var(--ink-muted)] sm:flex-row">
        <p>{tr.footer.built}</p>
        <a
          href="#inicio"
          className="rounded-full border border-[var(--border)] bg-[var(--panel)] px-4 py-1.5 text-xs font-bold text-[var(--ink)] transition hover:bg-[var(--accent)] hover:text-[var(--accent-ink)]"
        >
          {tr.footer.top}
        </a>
      </div>
    </footer>
  );
}
