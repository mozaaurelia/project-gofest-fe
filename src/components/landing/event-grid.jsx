"use client";

import { motion } from "framer-motion";
import EventCard from "./event-card";

const EVENTS = [
  { name: "Euphoria Life Festival", city: "Bandung", date: "Coming Soon", price: "Rp 95K", image: "https://picsum.photos/seed/euphorialife/400/240" },
  { name: "Ruang Bermusik", city: "Tasikmalaya", date: "9 Jan 2027", price: "Rp 85K", image: "https://picsum.photos/seed/ruangbermusik/400/240" },
  { name: "Warna Nada Fest", city: "Bekasi", date: "29 Nov 2026", price: "Rp 100K", image: "https://picsum.photos/seed/warnanadafest/400/240" },
  { name: "Buahbatu Equals Run", city: "Bandung", date: "26 Des 2026", price: "Rp 250K", image: "https://picsum.photos/seed/buahbaruRun/400/240" },
];

export default function EventGrid({ title = "Event Menarik Lainnya", subtitle }) {
  return (
    <section className="mx-auto max-w-[1400px] px-6 py-10">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="font-display text-xl font-bold text-[var(--gf-text)] md:text-2xl">{title}</h2>
          {subtitle && <p className="mt-1 text-xs text-[var(--gf-text-muted)]">{subtitle}</p>}
        </div>
        <a href="/auth/login" className="hidden items-center gap-1.5 rounded-full border border-[var(--gf-border)] px-4 py-2 text-xs font-semibold text-[var(--gf-text)] transition-colors hover:border-[var(--gf-teal)] sm:flex">
          Lihat Semua Event
          <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none"><path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </a>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {EVENTS.map((event, i) => (
          <motion.div key={event.name} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-40px" }} transition={{ duration: 0.4, delay: i * 0.06 }}>
            <EventCard event={event} className="w-full" />
          </motion.div>
        ))}
      </div>
    </section>
  );
}