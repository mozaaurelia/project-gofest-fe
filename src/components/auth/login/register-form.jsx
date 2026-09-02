"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import TicketIcon from "../../landing/ticket-icon";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.15 + i * 0.08, duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function RegisterForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    // TODO: hook ke auth logic / API
  }

  return (
    <div className="flex h-full flex-col justify-center px-6 sm:px-12 lg:px-20">
      <div className="mx-auto w-full max-w-sm rounded-2xl border border-[var(--gf-border)] bg-[var(--gf-surface)]/60 p-6 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.55)] backdrop-blur-sm sm:p-8">
        <motion.div
          custom={0}
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="mb-6 flex items-center justify-between"
        >
          <div className="flex items-center gap-2 lg:hidden">
            <TicketIcon className="h-8 w-6" />
            <span className="font-display text-lg font-bold text-[var(--gf-text)]">Go fest!</span>
          </div>
          <span className="ml-auto flex items-center gap-1.5 rounded-full border border-[var(--gf-border)] bg-[var(--gf-bg)] px-3 py-1.5 text-xs font-medium text-[var(--gf-text)]">
            ID
          </span>
        </motion.div>

        <motion.h1
          custom={1}
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="font-display text-2xl font-bold text-[var(--gf-text)]"
        >
          Buat akun baru
        </motion.h1>
        <motion.p
          custom={2}
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="mt-2 text-sm text-[var(--gf-text-muted)]"
        >
          Gabung sekarang dan temukan konser favoritmu.
        </motion.p>

        <motion.form
          custom={3}
          variants={fadeUp}
          initial="hidden"
          animate="show"
          onSubmit={handleSubmit}
          className="mt-6"
        >
          <label htmlFor="name" className="mb-2 block text-sm font-medium text-[var(--gf-text)]">
            Nama
          </label>
          <input
            id="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Nama lengkap"
            className="w-full rounded-xl border border-[var(--gf-border)] bg-[var(--gf-surface)] px-4 py-3 text-sm text-[var(--gf-text)] placeholder:text-[var(--gf-text-muted)] outline-none transition focus:border-[var(--gf-teal)] focus:shadow-[0_0_0_3px_rgba(47,168,192,0.15)]"
          />

          <label htmlFor="email" className="mb-2 mt-5 block text-sm font-medium text-[var(--gf-text)]">
            Email
          </label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
            className="w-full rounded-xl border border-[var(--gf-border)] bg-[var(--gf-surface)] px-4 py-3 text-sm text-[var(--gf-text)] placeholder:text-[var(--gf-text-muted)] outline-none transition focus:border-[var(--gf-teal)] focus:shadow-[0_0_0_3px_rgba(47,168,192,0.15)]"
          />

          <label htmlFor="password" className="mb-2 mt-5 block text-sm font-medium text-[var(--gf-text)]">
            Password
          </label>
          <div className="relative">
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              className="w-full rounded-xl border border-[var(--gf-border)] bg-[var(--gf-surface)] px-4 py-3 pr-11 text-sm text-[var(--gf-text)] placeholder:text-[var(--gf-text-muted)] outline-none transition focus:border-[var(--gf-teal)] focus:shadow-[0_0_0_3px_rgba(47,168,192,0.15)]"
            />
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--gf-text-muted)] hover:text-[var(--gf-text)]"
              aria-label={showPassword ? "Sembunyikan password" : "Tampilkan password"}
            >
              {showPassword ? <EyeOffIcon /> : <EyeIcon />}
            </button>
          </div>

          <motion.button
            type="submit"
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.98 }}
            className="mt-8 flex w-full items-center justify-center gap-2 rounded-xl py-3.5 text-sm font-semibold text-[#10151d] shadow-lg shadow-[#2fa8c0]/20 transition-shadow duration-300 hover:shadow-[0_16px_36px_-8px_rgba(47,168,192,0.55)]"
            style={{ background: "var(--gf-gradient)" }}
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none">
              <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM19 8v6M16 11h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Daftar
          </motion.button>

          <p className="mt-4 text-center text-xs text-[var(--gf-text-muted)]">
            Dengan mendaftar, kamu menyetujui{" "}
            <a href="#" className="font-medium text-[var(--gf-teal)] hover:underline">
              Syarat &amp; Ketentuan
            </a>
          </p>
        </motion.form>
      </div>
    </div>
  );
}

function EyeIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="none">
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

function EyeOffIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="none">
      <path d="M3 3l18 18M10.6 10.6a3 3 0 0 0 4.24 4.24M9.5 5.2C10.3 5.06 11.13 5 12 5c6.5 0 10 7 10 7a13.1 13.1 0 0 1-3.1 3.9M6.1 6.6C3.9 8.1 2 12 2 12a13.1 13.1 0 0 0 5.16 5.6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}