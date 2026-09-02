"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import TicketIcon from "./ticket-icon";
import { useTheme } from "../../context/theme-context";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    onScroll();

    window.addEventListener("scroll", onScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <motion.header
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{
        duration: 0.5,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="fixed inset-x-0 top-0 z-50 flex justify-center"
    >
      <motion.div
        animate={{
          width: scrolled ? "88%" : "100%",
          maxWidth: scrolled ? "1200px" : "1400px",
          borderRadius: scrolled ? "9999px" : "0px",
          marginTop: scrolled ? "12px" : "0px",
          backgroundColor: scrolled
            ? "var(--gf-nav-solid)"
            : "var(--gf-nav-transparent)",
          borderColor: scrolled
            ? "var(--gf-border)"
            : "transparent",
          boxShadow: scrolled
            ? "0 8px 24px rgba(0,0,0,0.25)"
            : "0 0 0 rgba(0,0,0,0)",
          backdropFilter: scrolled
            ? "blur(20px) saturate(1.6)"
            : "blur(8px) saturate(1)",
        }}
        transition={{
          duration: 0.35,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="border"
      >
        <div className="mx-auto flex max-w-[1400px] items-center gap-6 px-6 py-4">
          {/* Logo */}
          <Link
            href="/"
            className="flex flex-none items-center gap-2"
          >
            <TicketIcon className="h-8 w-6" />

            <span className="font-display text-xl font-bold text-[var(--gf-text)]">
              Go fest!
            </span>
          </Link>

          {/* Kategori */}
          <button className="hidden items-center gap-1.5 text-sm text-[var(--gf-text-muted)] transition-colors hover:text-[var(--gf-text)] lg:flex">
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
              <rect x="3" y="3" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.8" />
              <rect x="14" y="3" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.8" />
              <rect x="3" y="14" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.8" />
              <rect x="14" y="14" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.8" />
            </svg>
            Kategori
            <svg viewBox="0 0 24 24" className="h-3 w-3" fill="none" aria-hidden="true">
              <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          {/* Search */}
          <div className="hidden flex-1 items-center gap-2 rounded-full border border-[var(--gf-border)] bg-[var(--gf-surface)] px-5 py-2.5 md:flex">
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4 flex-none text-[var(--gf-text-muted)]"
              fill="none"
              aria-hidden="true"
            >
              <circle
                cx="11"
                cy="11"
                r="7"
                stroke="currentColor"
                strokeWidth="1.8"
              />

              <path
                d="m20 20-3.2-3.2"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>

            <input
              type="text"
              placeholder="Cari konser, festival, atau workshop..."
              className="w-full bg-transparent text-sm text-[var(--gf-text)] placeholder:text-[var(--gf-text-muted)] focus:outline-none"
            />
          </div>

          {/* Navigation Actions */}
          <div className="ml-auto flex flex-none items-center gap-3">
            {/* Panduan Creator */}
            <a
              href="/auth/login"
              className="hidden items-center gap-1.5 text-sm text-[var(--gf-text-muted)] transition-colors hover:text-[var(--gf-text)] sm:flex"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-4 w-4"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M4 6h16M4 12h16M4 18h10"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </svg>

              Panduan Creator
            </a>

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--gf-border)] text-[var(--gf-text-muted)] transition-colors hover:text-[var(--gf-text)]"
              aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            >
              <AnimatePresence mode="wait" initial={false}>
                {theme === "dark" ? (
                  <motion.svg
                    key="sun"
                    viewBox="0 0 24 24"
                    className="h-4 w-4"
                    fill="none"
                    initial={{ opacity: 0, rotate: -90 }}
                    animate={{ opacity: 1, rotate: 0 }}
                    exit={{ opacity: 0, rotate: 90 }}
                    transition={{ duration: 0.2 }}
                  >
                    <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.8" />
                    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                  </motion.svg>
                ) : (
                  <motion.svg
                    key="moon"
                    viewBox="0 0 24 24"
                    className="h-4 w-4"
                    fill="none"
                    initial={{ opacity: 0, rotate: 90 }}
                    animate={{ opacity: 1, rotate: 0 }}
                    exit={{ opacity: 0, rotate: -90 }}
                    transition={{ duration: 0.2 }}
                  >
                    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </motion.svg>
                )}
              </AnimatePresence>
            </button>

            {/* CTA */}
            <a
              href="/auth/login"
              className="rounded-full px-4 py-2 text-sm font-semibold text-[var(--gf-card-text)] transition-transform hover:scale-[1.03]"
              style={{
                background: "var(--gf-gradient)",
              }}
            >
              Gabung ke Go fest!
            </a>
          </div>
        </div>
      </motion.div>
    </motion.header>
  );
}
