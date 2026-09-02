"use client";

import { motion } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1];

// Pola tiruan QR (grid 9x9), bukan QR beneran - cuma simulasi visual.
const QR_GRID = [
  "111111010",
  "100000101",
  "101110110",
  "101110001",
  "101110101",
  "100000100",
  "111111011",
  "010010101",
  "101101110",
];

/**
 * TicketPhoneShowcase - 2 phone mockup (frame iPhone: dynamic island,
 * tombol samping) yang saling tumpang tindih dengan rotasi berlawanan.
 *
 * Entrance: fade + slide dari bawah + rotate ke posisi miring akhir
 * (staggered: phone belakang duluan). Setelah itu floating loop pelan
 * dengan phase beda biar nggak gerak barengan.
 */
export default function TicketPhoneShowcase() {
  return (
    <div className="relative mx-auto h-full w-full max-w-[340px]">
      {/* Phone belakang - detail event, miring ke kiri */}
      <motion.div
        initial={{ opacity: 0, y: 56, rotate: 0 }}
        animate={{ opacity: 1, y: 0, rotate: -9 }}
        transition={{ duration: 0.7, delay: 0.45, ease: EASE }}
        className="absolute left-0 top-[16%] z-0 h-[72%] aspect-[9/19] will-change-transform"
      >
        <motion.div
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 1.2 }}
          className="h-full w-full"
        >
          <PhoneFrame>
            <DetailEventScreen />
          </PhoneFrame>
        </motion.div>
      </motion.div>

      {/* Phone depan - tiket, lebih besar & miring ke kanan */}
      <motion.div
        initial={{ opacity: 0, y: 64, rotate: 0 }}
        animate={{ opacity: 1, y: 0, rotate: 9 }}
        transition={{ duration: 0.7, delay: 0.6, ease: EASE }}
        className="absolute right-0 top-0 z-10 h-full aspect-[9/19] will-change-transform"
      >
        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1.8 }}
          className="h-full w-full"
        >
          <PhoneFrame>
            <TicketScreen />
          </PhoneFrame>
        </motion.div>
      </motion.div>
    </div>
  );
}

function PhoneFrame({ children }) {
  return (
    <div className="relative h-full w-full rounded-[2.2rem] border border-[#2b3542] bg-[#151a22] p-1.5 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.7)]">
      {/* tombol samping */}
      <span className="absolute -left-0.5 top-[18%] h-5 w-[3px] rounded-full bg-[#2b3542]" />
      <span className="absolute -left-0.5 top-[30%] h-8 w-[3px] rounded-full bg-[#2b3542]" />
      <span className="absolute -right-0.5 top-[24%] h-10 w-[3px] rounded-full bg-[#2b3542]" />

      <div className="relative h-full w-full overflow-hidden rounded-[1.7rem] bg-[var(--gf-surface)]">
        {children}
        {/* dynamic island */}
        <span className="absolute left-1/2 top-2 z-20 h-[18px] w-16 -translate-x-1/2 rounded-full bg-black" />
      </div>
    </div>
  );
}

/* ---------- Layar tiket (phone depan) ---------- */

function TicketScreen() {
  return (
    <div className="flex h-full flex-col bg-[var(--gf-surface)] pt-8">
      <div className="flex items-center justify-between px-3">
        <span className="font-display text-[11px] font-extrabold tracking-tight text-[var(--gf-teal)]">
          GO FEST!
        </span>
        <span className="rounded-full border border-[var(--gf-border)] px-2 py-0.5 text-[8px] font-semibold text-[var(--gf-text-muted)]">
          E-TICKET
        </span>
      </div>

      <div
        className="mx-3 mt-2 flex h-16 items-center justify-center rounded-xl"
        style={{ background: "linear-gradient(120deg, var(--gf-teal), var(--gf-lime))" }}
      >
        <span className="font-display text-[10px] font-bold text-[#10151d]">
          #SUMMERFEST2026
        </span>
      </div>

      <p className="mt-2 px-3 font-display text-[12px] font-bold leading-tight text-[var(--gf-text)]">
        Summer Fest
      </p>
      <p className="px-3 font-display text-[12px] font-bold leading-tight text-[var(--gf-text)]">
        2026
      </p>

      <div className="mt-1.5 space-y-0.5 px-3 text-[8.5px] text-[var(--gf-text-muted)]">
        <p>Sab, 12 Jun 2026</p>
        <p>GBK Stadium, Jakarta</p>
        <p className="font-medium text-[var(--gf-text)]">Festival • Standing</p>
      </div>

      <div className="mx-auto mt-2 flex flex-1 flex-col items-center">
        <div className="mt-auto flex aspect-square w-20 items-center justify-center rounded-xl bg-white p-2 shadow-[0_10px_24px_-8px_rgba(0,0,0,0.6)]">
          <QrPattern />
        </div>
        <p className="pb-2 pt-1 text-center text-[7px] tracking-[0.18em] text-[var(--gf-text-muted)]">
          SUMMER-2481-6690
        </p>
      </div>
    </div>
  );
}

function QrPattern() {
  return (
    <div className="grid h-full w-full grid-cols-9 grid-rows-9 gap-px">
      {QR_GRID.flatMap((row, r) =>
        row.split("").map((cell, c) => (
          <div
            key={`${r}-${c}`}
            className={cell === "1" ? "bg-[#10151d]" : "bg-white"}
          />
        ))
      )}
    </div>
  );
}

/* ---------- Layar detail event (phone belakang) ---------- */

function DetailEventScreen() {
  return (
    <div className="flex h-full flex-col bg-[var(--gf-surface)] pt-8">
      <div
        className="mx-3 flex h-24 items-center justify-center overflow-hidden rounded-xl"
        style={{ background: "linear-gradient(135deg, #1f3b46 0%, #233140 55%, #35422b 100%)" }}
      >
        <span className="rounded bg-[#0d1218]/70 px-2 py-1 font-mono text-[7px] text-[#7bc943]">
          {"// taro image mu di sini"}
        </span>
      </div>

      <p className="mt-2 px-3 font-display text-[11px] font-bold leading-tight text-[var(--gf-text)]">
        GIG Fest Night
      </p>
      <p className="mt-0.5 px-3 text-[8px] text-[var(--gf-text-muted)]">
        Jum, 05 Sep 2026 • 19:00
      </p>
      <p className="px-3 text-[8px] text-[var(--gf-text-muted)]">
        Balai Sarbini, Jakarta
      </p>

      <div className="mt-auto flex items-center justify-between gap-2 px-3 pb-3 pt-2">
        <div>
          <p className="text-[7px] text-[var(--gf-text-muted)]">Mulai dari</p>
          <p className="font-display text-[11px] font-extrabold text-[var(--gf-teal)]">
            Rp149rb
          </p>
        </div>
        <span
          className="rounded-full px-3 py-1.5 text-[8px] font-semibold text-[#10151d] shadow-sm shadow-[#2fa8c0]/30"
          style={{ background: "var(--gf-gradient)" }}
        >
          Pesan Sekarang
        </span>
      </div>
    </div>
  );
}