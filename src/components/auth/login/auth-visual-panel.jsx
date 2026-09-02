"use client";

import { motion } from "framer-motion";
import TicketIcon from "../../landing/ticket-icon";
import TicketPhoneShowcase from "./ticket-phone-showcase";

/**
 * AuthVisualPanel - overlay panel halaman login/register gabungan.
 * Dekorasi lingkaran konsentris di atas surface gelap, pakai gradient
 * teal-lime brand, plus showcase 2 phone mockup.
 *
 * Panel ini yang "geser" kiri-kanan menutupi form login/register, jadi
 * teks CTA menyesuaikan posisi + mode yang sedang aktif:
 * - mode "login"    (overlay nutupin kanan)  -> "Belum punya akun? Daftar di sini"
 * - mode "register" (overlay nutupin kiri)   -> "Sudah punya akun? Masuk di sini"
 */
export default function AuthVisualPanel({ mode = "login", onToggle }) {
  const isLogin = mode === "login";

  return (
    <div className="relative flex h-full flex-col overflow-hidden bg-[var(--gf-surface)]">
      <Rings />

      <div className="relative z-10 flex h-full flex-col justify-center px-8 py-14 lg:px-16">
        {/* Logo + tagline */}
        <motion.div
          initial={{ opacity: 0, y: 24, x: -16 }}
          animate={{ opacity: 1, y: 0, x: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center text-center"
        >
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
            className="flex items-center gap-3"
          >
            <TicketIcon className="h-12 w-9" />
            <span className="font-display text-3xl font-extrabold text-[var(--gf-text)]">
              Go fest!
            </span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.6 }}
            className="mx-auto mt-3 max-w-xs text-sm text-[var(--gf-text-muted)]"
          >
            Satu platform buat semua tiket konser dan festival favorit kamu.
          </motion.p>
        </motion.div>

        {/* Phone showcase - isi sisa ruang setelah logo + teks */}
        <div className="mt-6 min-h-0 flex-1">
          <TicketPhoneShowcase />
        </div>

        {/* CTA dinamis */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="mt-8 flex flex-col items-center"
        >
          <motion.p
            key={mode}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="text-sm font-medium text-[var(--gf-text)]"
          >
            {isLogin ? "Belum punya akun?" : "Sudah punya akun?"}
          </motion.p>
          <button
            onClick={onToggle}
            className="mt-3 inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold text-[#10151d] shadow-lg shadow-[#2fa8c0]/20 transition-shadow duration-300 hover:shadow-[0_16px_36px_-8px_rgba(47,168,192,0.55)]"
            style={{ background: "var(--gf-gradient)" }}
          >
            {isLogin ? "Daftar di sini" : "Masuk di sini"}
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none">
              <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </motion.div>
      </div>
    </div>
  );
}

function Rings() {
  const rings = [
    { size: 440, delay: 0 },
    { size: 300, delay: 0.15 },
    { size: 170, delay: 0.3 },
  ];

  return (
    <div className="pointer-events-none absolute -bottom-8 -left-8 z-0">
      {rings.map((ring, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: ring.delay, ease: "easeOut" }}
          className="absolute rounded-full"
          style={{
            width: ring.size,
            height: ring.size,
            left: -ring.size / 2,
            bottom: -ring.size / 2,
            border: "1.5px solid transparent",
            backgroundImage:
              "linear-gradient(var(--gf-surface), var(--gf-surface)), var(--gf-gradient)",
            backgroundOrigin: "border-box",
            backgroundClip: "content-box, border-box",
            opacity: 0.4 - i * 0.12,
          }}
        >
          <motion.div
            className="h-full w-full"
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 5 + i, repeat: Infinity, ease: "easeInOut", delay: i * 0.4 }}
          />
        </motion.div>
      ))}
    </div>
  );
}