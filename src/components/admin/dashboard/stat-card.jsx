"use client";

import { motion } from "framer-motion";

export default function StatCard({ label, value, trend, trendUp, icon }) {
  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="rounded-2xl border border-[var(--gf-border)] bg-[var(--gf-surface)] p-5">
      <div className="flex items-start justify-between">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl" style={{ background: "rgba(47,168,192,0.12)" }}>
          {icon}
        </span>
        {trend && (
          <span className={`flex items-center gap-1 rounded-full px-2 py-1 text-[10px] font-semibold ${trendUp ? "text-[var(--gf-lime)]" : "text-red-400"}`} style={{ background: trendUp ? "rgba(143,209,79,0.12)" : "rgba(242,84,91,0.12)" }}>
            <svg viewBox="0 0 24 24" className={`h-3 w-3 ${trendUp ? "" : "rotate-180"}`} fill="none">
              <path d="M12 19V5M6 11l6-6 6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            {trend}
          </span>
        )}
      </div>
      <p className="mt-4 text-2xl font-bold text-[var(--gf-text)]">{value}</p>
      <p className="mt-1 text-xs text-[var(--gf-text-muted)]">{label}</p>
    </motion.div>
  );
}