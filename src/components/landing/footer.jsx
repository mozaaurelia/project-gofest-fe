"use client";

import TicketIcon from "./ticket-icon";

export default function Footer() {
  return (
    <footer className="border-t border-[var(--gf-border)] bg-[var(--gf-surface)]">
      <div className="mx-auto max-w-[1400px] px-6 py-16">
        <div className="flex flex-col gap-8 sm:flex-row sm:justify-between">
          <div className="max-w-xs">
            <div className="flex items-center gap-2">
              <TicketIcon className="h-7 w-6" />
              <span className="font-display text-lg font-bold text-[var(--gf-text)]">Go fest!</span>
            </div>
            <p className="mt-3 text-sm text-[var(--gf-text-muted)]">
              Platform pemesanan tiket konser dan festival. Cari fest, langsung checkout.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            <FooterCol title="Jelajahi" items={["Semua Event", "Kategori", "Kota"]} />
            <FooterCol title="Bantuan" items={["FAQ", "Refund", "Kontak"]} />
            <FooterCol title="Perusahaan" items={["Tentang", "Panduan Creator", "Karier"]} />
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-[var(--gf-border)] pt-6 text-xs text-[var(--gf-text-muted)] sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Go fest! Semua hak dilindungi.</p>
          <div className="flex gap-4">
            <a href="/auth/login" className="hover:text-[var(--gf-text)]">Privasi</a>
            <a href="/auth/login" className="hover:text-[var(--gf-text)]">Syarat & Ketentuan</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, items }) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-wide text-[var(--gf-text)]">{title}</p>
      <ul className="mt-3 space-y-2">
        {items.map((item) => (
          <li key={item}>
            <a href="/auth/login" className="text-sm text-[var(--gf-text-muted)] transition-colors hover:text-[var(--gf-text)]">{item}</a>
          </li>
        ))}
      </ul>
    </div>
  );
}