"use client";

import { useEffect, useRef } from "react";
import EventCard from "./event-card";

const EVENTS = [
  { name: "Bumi Harmoni Fest", city: "Bandung", date: "14 Sep 2026", price: "Rp 250K", badge: "Hampir Habis", image: "https://picsum.photos/seed/bumiharmoni/400/240" },
  { name: "Sunset Beats", city: "Bali", date: "28 Sep 2026", price: "Rp 375K", image: "https://picsum.photos/seed/sunsetbeats/400/240" },
  { name: "Djakarta Sound Fest", city: "Jakarta", date: "5 Okt 2026", price: "Rp 420K", badge: "Baru", image: "https://picsum.photos/seed/djakartasound/400/240" },
  { name: "Lembah Riuh", city: "Malang", date: "12 Okt 2026", price: "Rp 195K", image: "https://picsum.photos/seed/lembahriuh/400/240" },
  { name: "Pesisir Nada", city: "Semarang", date: "20 Okt 2026", price: "Rp 280K", image: "https://picsum.photos/seed/pesisirnada/400/240" },
  { name: "Kota Kilau", city: "Surabaya", date: "2 Nov 2026", price: "Rp 450K", badge: "Hot", image: "https://picsum.photos/seed/kotakilau/400/240" },
];

export default function EventCarousel() {
  const trackRef = useRef(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let raf;
    let paused = false;

    const step = () => {
      if (!paused) {
        track.scrollLeft += 0.6;
        if (track.scrollLeft >= track.scrollWidth - track.clientWidth - 1) track.scrollLeft = 0;
      }
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);

    const onEnter = () => (paused = true);
    const onLeave = () => (paused = false);
    track.addEventListener("mouseenter", onEnter);
    track.addEventListener("mouseleave", onLeave);

    return () => {
      cancelAnimationFrame(raf);
      track.removeEventListener("mouseenter", onEnter);
      track.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  function scrollBy(amount) {
    trackRef.current?.scrollBy({ left: amount, behavior: "smooth" });
  }

  return (
    <section className="mx-auto max-w-[1400px] px-6 py-8">
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h2 className="font-display text-xl font-bold text-[var(--gf-text)] md:text-2xl">Rekomendasi Event Untuk Anda</h2>
          <p className="mt-1 text-xs text-[var(--gf-text-muted)]">Event-event pilihan yang mungkin sesuai minat kamu</p>
        </div>
        <div className="hidden gap-2 sm:flex">
          <button onClick={() => scrollBy(-280)} className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--gf-border)] text-[var(--gf-text-muted)] hover:text-[var(--gf-text)]" aria-label="Sebelumnya">
            <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none"><path d="M15 6l-6 6 6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
          <button onClick={() => scrollBy(280)} className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--gf-border)] text-[var(--gf-text-muted)] hover:text-[var(--gf-text)]" aria-label="Selanjutnya">
            <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none"><path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
        </div>
      </div>

      <div ref={trackRef} className="flex gap-4 overflow-x-auto gf-scroll-hide">
        {[...EVENTS, ...EVENTS].map((event, i) => (
          <EventCard key={`${event.name}-${i}`} event={event} className="w-96" />
        ))}
      </div>
    </section>
  );
}