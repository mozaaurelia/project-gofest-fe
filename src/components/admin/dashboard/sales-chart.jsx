"use client";

import { motion } from "framer-motion";

const DATA = [
  { day: "Sen", value: 42 }, { day: "Sel", value: 58 }, { day: "Rab", value: 51 },
  { day: "Kam", value: 74 }, { day: "Jum", value: 88 }, { day: "Sab", value: 96 }, { day: "Min", value: 70 },
];

export default function SalesChart() {
  const max = Math.max(...DATA.map((d) => d.value));

  return (
    <div className="rounded-2xl border border-[var(--gf-border)] bg-[var(--gf-surface)] p-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h3 className="font-display text-base font-bold text-[var(--gf-text)]">Penjualan Tiket</h3>
          <p className="mt-0.5 text-xs text-[var(--gf-text-muted)]">7 hari terakhir</p>
        </div>
        <span className="rounded-full border border-[var(--gf-border)] px-3 py-1 text-[10px] font-medium text-[var(--gf-text-muted)]">Minggu ini</span>
      </div>

      <div className="flex h-40 items-end gap-3">
        {DATA.map((d, i) => (
          <div key={d.day} className="flex flex-1 flex-col items-center gap-2">
            <motion.div
              initial={{ height: 0 }}
              animate={{ height: `${(d.value / max) * 100}%` }}
              transition={{ duration: 0.6, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="w-full max-w-8 rounded-t-md"
              style={{ background: "var(--gf-gradient)", minHeight: 4 }}
            />
            <span className="text-[10px] text-[var(--gf-text-muted)]">{d.day}</span>
          </div>
        ))}
      </div>
    </div>
  );
}