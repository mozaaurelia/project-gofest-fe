"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "../../../context/theme-context";

export default function Header({ title, subtitle }) {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--gf-border)] bg-[var(--gf-bg)] px-6 py-5 lg:px-8">
      <div>
        <h1 className="font-display text-xl font-bold text-[var(--gf-text)]">{title}</h1>
        {subtitle && <p className="mt-0.5 text-xs text-[var(--gf-text-muted)]">{subtitle}</p>}
      </div>

      <div className="flex items-center gap-3">
        <div className="hidden items-center gap-2 rounded-full border border-[var(--gf-border)] bg-[var(--gf-surface)] px-4 py-2 sm:flex">
          <svg viewBox="0 0 24 24" className="h-4 w-4 text-[var(--gf-text-muted)]" fill="none">
            <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.8" />
            <path d="m20 20-3.2-3.2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
          <input placeholder="Cari pesanan, event..." className="w-40 bg-transparent text-sm text-[var(--gf-text)] placeholder:text-[var(--gf-text-muted)] outline-none" />
        </div>

        <button onClick={toggleTheme} className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--gf-border)] bg-[var(--gf-surface)] text-[var(--gf-text-muted)] hover:text-[var(--gf-text)]" aria-label="Toggle theme">
          <AnimatePresence mode="wait" initial={false}>
            <motion.span key={theme} initial={{ opacity: 0, rotate: -90 }} animate={{ opacity: 1, rotate: 0 }} exit={{ opacity: 0, rotate: 90 }} transition={{ duration: 0.2 }} className="flex">
              {theme === "dark" ? <SunIcon /> : <MoonIcon />}
            </motion.span>
          </AnimatePresence>
        </button>

        <button className="relative flex h-9 w-9 items-center justify-center rounded-full border border-[var(--gf-border)] bg-[var(--gf-surface)] text-[var(--gf-text-muted)] hover:text-[var(--gf-text)]">
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none">
            <path d="M6 8a6 6 0 1 1 12 0c0 4 1.5 5.5 1.5 5.5H4.5S6 12 6 8Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M9.5 17a2.5 2.5 0 0 0 5 0" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
          <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full" style={{ background: "var(--gf-lime)" }} />
        </button>
      </div>
    </header>
  );
}

function SunIcon() {
  return <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none"><circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.8" /><path d="M12 2v2M12 20v2M4 12H2M22 12h-2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>;
}
function MoonIcon() {
  return <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none"><path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" /></svg>;
}