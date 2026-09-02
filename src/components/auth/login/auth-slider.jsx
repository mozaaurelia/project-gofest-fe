"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import AuthVisualPanel from "./auth-visual-panel";
import LoginForm from "./login-form";
import RegisterForm from "./register-form";
import { useTheme } from "../../../context/theme-context";

/**
 * AuthSlider - halaman gabungan login + register dengan overlay panel
 * yang geser (pattern Hyper sign in/sign up).
 *
 * State bentuknya kebalik dari posisi overlay:
 * - mode "login"    -> form login terlihat di kiri, overlay nutupin kanan
 * - mode "register" -> form register terlihat di kanan, overlay nutupin kiri
 *
 * Slide dipicu hover: masuk ke overlay (yang lagi nutupin sisi lawan)
 * otomatis memindahkan mode, KECUALI ada input di form yang lagi aktif
 * masih dalam keadaan fokus (biar nggak keganggu pas ngetik).
 */
export default function AuthSlider() {
  const [mode, setMode] = useState("login");
  const [loginFocused, setLoginFocused] = useState(false);
  const [registerFocused, setRegisterFocused] = useState(false);
  const { theme, toggleTheme } = useTheme();

  const isLogin = mode === "login";

  function handleEnterLeft() {
    if (mode === "register" && !registerFocused) {
      setMode("login");
    }
  }

  function handleEnterRight() {
    if (mode === "login" && !loginFocused) {
      setMode("register");
    }
  }

  function handleEnterOverlay() {
    if (mode === "login") {
      if (!loginFocused) setMode("register");
    } else if (!registerFocused) {
      setMode("login");
    }
  }

  function handleToggle() {
    if (document.activeElement instanceof HTMLElement && document.activeElement.tagName === "INPUT") {
      document.activeElement.blur();
    }
    setMode((m) => (m === "login" ? "register" : "login"));
  }

  const slide = { duration: 0.5, ease: [0.22, 1, 0.36, 1] };
  const formFade = { duration: 0.4, ease: [0.22, 1, 0.36, 1] };

  return (
    <div className="relative min-h-screen overflow-hidden bg-[var(--gf-bg)]">
      {/* Theme toggle */}
      <motion.button
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        onClick={toggleTheme}
        className="fixed right-6 top-6 z-30 flex h-10 w-10 items-center justify-center rounded-full border border-[var(--gf-border)] bg-[var(--gf-surface)]/70 text-[var(--gf-text-muted)] backdrop-blur-sm transition-colors hover:text-[var(--gf-text)]"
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
      </motion.button>

      {/* Slot kiri - form login */}
      <div
        className="absolute inset-y-0 left-0 z-10 w-1/2"
        onMouseEnter={handleEnterLeft}
        onFocusCapture={() => setLoginFocused(true)}
        onBlurCapture={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) {
            setLoginFocused(false);
          }
        }}
      >
        <motion.div
          initial={false}
          animate={{ opacity: isLogin ? 1 : 0 }}
          transition={{ ...formFade, delay: isLogin ? 0.35 : 0 }}
          className={`h-full ${isLogin ? "" : "pointer-events-none"}`}
        >
          <LoginForm />
        </motion.div>
      </div>

      {/* Slot kanan - form register */}
      <div
        className="absolute inset-y-0 right-0 z-10 w-1/2"
        onMouseEnter={handleEnterRight}
        onFocusCapture={() => setRegisterFocused(true)}
        onBlurCapture={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) {
            setRegisterFocused(false);
          }
        }}
      >
        <motion.div
          initial={false}
          animate={{ opacity: isLogin ? 0 : 1 }}
          transition={{ ...formFade, delay: isLogin ? 0 : 0.35 }}
          className={`h-full ${isLogin ? "pointer-events-none" : ""}`}
        >
          <RegisterForm />
        </motion.div>
      </div>

      {/* Overlay branding - yang geser kiri/kanan */}
      <motion.div
        initial={false}
        animate={{ left: isLogin ? "50%" : "0%" }}
        transition={slide}
        onMouseEnter={handleEnterOverlay}
        className="absolute inset-y-0 z-20 w-1/2"
      >
        <AuthVisualPanel mode={mode} onToggle={handleToggle} />
      </motion.div>
    </div>
  );
}