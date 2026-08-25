"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import TicketIcon from "./ticket-icon";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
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
      className="fixed inset-x-0 top-0 z-50"
    >
      <motion.div
        animate={{
          backgroundColor: scrolled
            ? "rgba(27,34,45,0.85)"
            : "rgba(27,34,45,0.4)",
          borderColor: scrolled
            ? "var(--gf-border)"
            : "rgba(51,61,77,0)",
          boxShadow: scrolled
            ? "0 8px 24px rgba(0,0,0,0.25)"
            : "0 0 0 rgba(0,0,0,0)",
        }}
        transition={{
          duration: 0.3,
        }}
        className="border-b backdrop-blur-md"
      >
        <div className="mx-auto flex max-w-6xl items-center gap-6 px-6 py-3.5">
          {/* Logo */}
          <a
            href="/"
            className="flex flex-none items-center gap-2"
          >
            <TicketIcon className="h-8 w-6" />

            <span className="font-display text-lg font-bold text-[var(--gf-text)]">
              Go fest!
            </span>
          </a>

          {/* Search */}
          <div className="hidden flex-1 items-center gap-2 rounded-full border border-[var(--gf-border)] bg-[var(--gf-surface)] px-4 py-2 md:flex">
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
              href="#"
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

            {/* CTA */}
            <a
              href="#"
              className="rounded-full px-4 py-2 text-sm font-semibold text-[#10151d] transition-transform hover:scale-[1.03]"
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