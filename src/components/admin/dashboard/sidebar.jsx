"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import TicketIcon from "../../landing/ticket-icon";

const NAV_ITEMS = [
  { label: "Dashboard", href: "/admin/dashboard", icon: "grid" },
  { label: "Event", href: "/admin/events", icon: "calendar" },
  { label: "Kategori Tiket", href: "/admin/ticket-categories", icon: "tag" },
  { label: "Pesanan", href: "/admin/orders", icon: "cart" },
  { label: "Pembayaran", href: "/admin/payments", icon: "wallet" },
  { label: "Akun Admin", href: "/admin/admin-accounts", icon: "users" },
  { label: "Laporan", href: "/admin/reports", icon: "chart" },
  { label: "Pengaturan", href: "/admin/settings", icon: "settings" },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden h-screen w-64 flex-none flex-col border-r border-[var(--gf-border)] bg-[var(--gf-surface)] lg:flex">
      <div className="flex items-center gap-2 px-6 py-6">
        <TicketIcon className="h-8 w-6" />
        <span className="font-display text-lg font-bold text-[var(--gf-text)]">Go fest!</span>
      </div>

      <nav className="flex-1 space-y-1 px-3">
        {NAV_ITEMS.map((item) => {
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                active ? "text-[var(--gf-text)]" : "text-[var(--gf-text-muted)] hover:text-[var(--gf-text)]"
              }`}
            >
              {active && (
                <span className="absolute inset-0 rounded-xl opacity-10" style={{ background: "var(--gf-gradient)" }} />
              )}
              {active && (
                <span className="absolute left-0 top-1/2 h-5 w-1 -translate-y-1/2 rounded-full" style={{ background: "var(--gf-gradient)" }} />
              )}
              <Glyph name={item.icon} active={active} />
              <span className="relative">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-[var(--gf-border)] p-4">
        <div className="flex items-center gap-3 rounded-xl bg-[var(--gf-bg)] p-3">
          <div className="h-9 w-9 flex-none rounded-full" style={{ background: "var(--gf-gradient)" }} />
          <div className="min-w-0">
            <p className="truncate text-xs font-semibold text-[var(--gf-text)]">Admin Go fest!</p>
            <p className="truncate text-[10px] text-[var(--gf-text-muted)]">admin@gofest.id</p>
          </div>
        </div>
      </div>
    </aside>
  );
}

function Glyph({ name, active }) {
  const common = { viewBox: "0 0 24 24", fill: "none", className: "h-4.5 w-4.5 flex-none relative", stroke: active ? "var(--gf-teal)" : "currentColor", strokeWidth: "1.8" };
  switch (name) {
    case "grid": return <svg {...common}><rect x="3" y="3" width="8" height="8" rx="2" /><rect x="13" y="3" width="8" height="8" rx="2" /><rect x="3" y="13" width="8" height="8" rx="2" /><rect x="13" y="13" width="8" height="8" rx="2" /></svg>;
    case "calendar": return <svg {...common}><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4" strokeLinecap="round" /></svg>;
    case "tag": return <svg {...common}><path d="M12 3h6a2 2 0 0 1 2 2v6l-9 9-8-8 9-9Z" strokeLinejoin="round" /><circle cx="16" cy="7" r="1.5" /></svg>;
    case "cart": return <svg {...common}><circle cx="9" cy="20" r="1.5" /><circle cx="18" cy="20" r="1.5" /><path d="M2 3h2l2.4 12.2a2 2 0 0 0 2 1.8h8.2a2 2 0 0 0 2-1.6L21 8H6" strokeLinecap="round" strokeLinejoin="round" /></svg>;
    case "wallet": return <svg {...common}><rect x="3" y="6" width="18" height="13" rx="2" /><path d="M16 13h3M3 10h18" strokeLinecap="round" /></svg>;
    case "users": return <svg {...common}><circle cx="9" cy="8" r="3.2" /><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M15 8.2a3.2 3.2 0 1 1 3 4.3M20 20c0-2.4-1.6-4.5-3.8-5.4" strokeLinecap="round" /></svg>;
    case "chart": return <svg {...common}><path d="M4 20V10M11 20V4M18 20v-7" strokeLinecap="round" /></svg>;
    case "settings": return <svg {...common}><circle cx="12" cy="12" r="3" /><path d="M19.4 13a7.9 7.9 0 0 0 0-2l2-1.5-2-3.4-2.3.9a8 8 0 0 0-1.7-1L15 3.5h-4l-.4 2.5a8 8 0 0 0-1.7 1l-2.3-.9-2 3.4L6.6 11a7.9 7.9 0 0 0 0 2l-2 1.5 2 3.4 2.3-.9a8 8 0 0 0 1.7 1L9 20.5h4l.4-2.5a8 8 0 0 0 1.7-1l2.3.9 2-3.4-2-1.5Z" strokeLinecap="round" strokeLinejoin="round" /></svg>;
    default: return null;
  }
}