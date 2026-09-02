"use client";

import StatCard from "./stat-card";

export default function StatsGrid() {
  const stats = [
    { label: "Total Pendapatan", value: "Rp 128,4Jt", trend: "+12.4%", trendUp: true, icon: <WalletIcon /> },
    { label: "Tiket Terjual", value: "3.482", trend: "+8.1%", trendUp: true, icon: <TicketIconGlyph /> },
    { label: "Event Aktif", value: "18", trend: "+2", trendUp: true, icon: <CalendarIcon /> },
    { label: "Pembayaran Pending", value: "24", trend: "-5.2%", trendUp: false, icon: <ClockIcon /> },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((s) => <StatCard key={s.label} {...s} />)}
    </div>
  );
}

const iconProps = { viewBox: "0 0 24 24", fill: "none", className: "h-5 w-5", stroke: "var(--gf-teal)", strokeWidth: "1.8" };
function WalletIcon() { return <svg {...iconProps}><rect x="3" y="6" width="18" height="13" rx="2" /><path d="M16 13h3M3 10h18" strokeLinecap="round" /></svg>; }
function TicketIconGlyph() { return <svg {...iconProps}><path d="M4 8.5 8 4.5a2 2 0 0 1 2.8 0l8.7 8.7a2 2 0 0 1 0 2.8L15.5 20a2 2 0 0 1-2.8 0L4 11.3a2 2 0 0 1 0-2.8Z" strokeLinejoin="round" /><path d="M9.5 9.5 14 14" strokeLinecap="round" strokeDasharray="1.5 2.5" /></svg>; }
function CalendarIcon() { return <svg {...iconProps}><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4" strokeLinecap="round" /></svg>; }
function ClockIcon() { return <svg {...iconProps}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3.5 2" strokeLinecap="round" /></svg>; }