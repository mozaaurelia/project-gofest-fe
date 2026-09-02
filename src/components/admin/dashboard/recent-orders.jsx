"use client";

const ORDERS = [
  { buyer: "Fajar Saputra", event: "Bumi Harmoni Fest", amount: "Rp 250.000", status: "Lunas", date: "31 Agu 2026" },
  { buyer: "Nadia Putri", event: "Sunset Beats", amount: "Rp 375.000", status: "Pending", date: "31 Agu 2026" },
  { buyer: "Rizky Ramadhan", event: "Djakarta Sound Fest", amount: "Rp 420.000", status: "Lunas", date: "30 Agu 2026" },
  { buyer: "Salsabila Rahma", event: "Lembah Riuh", amount: "Rp 195.000", status: "Gagal", date: "30 Agu 2026" },
  { buyer: "Bagas Wirawan", event: "Kota Kilau", amount: "Rp 450.000", status: "Lunas", date: "29 Agu 2026" },
];

const STATUS_STYLE = {
  Lunas: { bg: "rgba(143,209,79,0.12)", text: "#8fd14f" },
  Pending: { bg: "rgba(250,204,21,0.12)", text: "#facc15" },
  Gagal: { bg: "rgba(242,84,91,0.12)", text: "#f2545b" },
};

export default function RecentOrders() {
  return (
    <div className="rounded-2xl border border-[var(--gf-border)] bg-[var(--gf-surface)] p-6">
      <div className="mb-5 flex items-center justify-between">
        <h3 className="font-display text-base font-bold text-[var(--gf-text)]">Pesanan Terbaru</h3>
        <a href="/admin/orders" className="text-xs font-semibold text-[var(--gf-teal)] hover:underline">Lihat semua</a>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[560px] border-collapse text-sm">
          <thead>
            <tr className="border-b border-[var(--gf-border)] text-left text-[11px] uppercase tracking-wide text-[var(--gf-text-muted)]">
              <th className="pb-3 font-medium">Pembeli</th>
              <th className="pb-3 font-medium">Event</th>
              <th className="pb-3 font-medium">Jumlah</th>
              <th className="pb-3 font-medium">Status</th>
              <th className="pb-3 font-medium">Tanggal</th>
            </tr>
          </thead>
          <tbody>
            {ORDERS.map((o, i) => {
              const s = STATUS_STYLE[o.status];
              return (
                <tr key={i} className="border-b border-[var(--gf-border)] last:border-0">
                  <td className="py-3 font-medium text-[var(--gf-text)]">{o.buyer}</td>
                  <td className="py-3 text-[var(--gf-text-muted)]">{o.event}</td>
                  <td className="py-3 font-semibold text-[var(--gf-text)]">{o.amount}</td>
                  <td className="py-3">
                    <span className="rounded-full px-2.5 py-1 text-[11px] font-semibold" style={{ background: s.bg, color: s.text }}>{o.status}</span>
                  </td>
                  <td className="py-3 text-[var(--gf-text-muted)]">{o.date}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}