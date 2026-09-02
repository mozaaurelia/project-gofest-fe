"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function EventCard({ event, className = "" }) {
  const { name, city, date, price, image, badge } = event;

  return (
    <Link href="/auth/login" className="block">
      <motion.article whileHover={{ y: -6 }} className={`flex flex-none flex-col overflow-hidden rounded-2xl border border-[var(--gf-border)] bg-[var(--gf-card)] ${className}`}>
        <div className="relative flex h-52 items-end overflow-hidden p-4">
          <img src={image} alt={name} className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
          {badge && <span className="absolute right-2 top-2 rounded-full bg-black/30 px-2.5 py-0.5 text-[10px] font-semibold text-white backdrop-blur">{badge}</span>}
          <p className="relative z-10 font-display text-lg font-bold leading-tight text-white drop-shadow-sm">{name}</p>
        </div>

        <div className="gf-perforation mx-0">
          <span className="gf-notch gf-notch-left" />
          <span className="gf-notch gf-notch-right" />
        </div>

        <div className="flex flex-1 flex-col justify-between gap-3 p-5">
          <div className="flex items-center gap-3 text-[11px] text-[var(--gf-card-muted)]">
            <span className="flex items-center gap-1"><CalendarIcon /> {date}</span>
            <span className="flex items-center gap-1"><PinIcon /> {city}</span>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[10px] text-[var(--gf-card-muted)]">Mulai dari</p>
              <p className="text-sm font-bold text-[var(--gf-card-text)]">{price}</p>
            </div>
            <span className="rounded-full px-4 py-2 text-xs font-semibold text-[var(--gf-card-text)]" style={{ background: "var(--gf-gradient)" }}>
              Beli Tiket
            </span>
          </div>
        </div>
      </motion.article>
    </Link>
  );
}

function PinIcon() {
  return <svg viewBox="0 0 24 24" className="h-3 w-3" fill="none"><path d="M12 21s-6.5-5.9-6.5-11A6.5 6.5 0 0 1 18.5 10c0 5.1-6.5 11-6.5 11Z" stroke="currentColor" strokeWidth="1.8" /><circle cx="12" cy="10" r="2.2" stroke="currentColor" strokeWidth="1.8" /></svg>;
}

function CalendarIcon() {
  return <svg viewBox="0 0 24 24" className="h-3 w-3" fill="none"><rect x="4" y="5.5" width="16" height="14.5" rx="2" stroke="currentColor" strokeWidth="1.8" /><path d="M4 10h16M8 3.5v3M16 3.5v3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>;
}