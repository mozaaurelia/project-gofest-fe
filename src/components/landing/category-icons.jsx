"use client";

import Link from "next/link";

const CATEGORIES = [
  { name: "Pop", icon: "pop" },
  { name: "Rock", icon: "rock" },
  { name: "Indie", icon: "indie" },
  { name: "R&B", icon: "rnb" },
  { name: "K-Pop", icon: "kpop" },
];

export default function CategoryIcons() {
  return (
    <section className="mx-auto max-w-[1400px] px-6 py-10">
      <h2 className="font-display mb-5 text-lg font-bold text-[var(--gf-text)]">Kategori Genre Musik</h2>
      <div className="grid grid-cols-5 gap-4">
        {CATEGORIES.map((cat) => (
          <Link
            key={cat.name}
            href="/auth/login"
            className="flex flex-col items-center gap-3 rounded-2xl border border-[var(--gf-border)] bg-[var(--gf-card)] py-5 transition-transform hover:-translate-y-1"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-full" style={{ background: "rgba(47,168,192,0.12)" }}>
              <CategoryGlyph name={cat.icon} />
            </span>
            <span className="text-xs font-medium text-[var(--gf-card-muted)]">{cat.name}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}

function CategoryGlyph({ name }) {
  const common = { viewBox: "0 0 24 24", fill: "none", className: "h-5 w-5", stroke: "var(--gf-teal)", strokeWidth: "1.8" };
  switch (name) {
    case "pop": return <svg {...common}><path d="M9 18V5l10-2v13" strokeLinecap="round" strokeLinejoin="round" /><circle cx="6" cy="18" r="3" /><circle cx="16" cy="16" r="3" /><path d="M14 8l3-1" strokeLinecap="round" /></svg>;
    case "rock": return <svg {...common}><path d="M9 18V5l10-2v13" strokeLinecap="round" strokeLinejoin="round" /><circle cx="6" cy="18" r="3" /><circle cx="16" cy="16" r="3" /><path d="M12 2l1.5 3h3L14 8l1 3-3-2-3 2 1-3-2.5-3h3Z" strokeLinejoin="round" /></svg>;
    case "indie": return <svg {...common}><path d="M9 18V5l10-2v13" strokeLinecap="round" strokeLinejoin="round" /><circle cx="6" cy="18" r="3" /><circle cx="16" cy="16" r="3" /><path d="M11 10v4M13 9v5" strokeLinecap="round" /></svg>;
    case "rnb": return <svg {...common}><path d="M9 18V5l10-2v13" strokeLinecap="round" strokeLinejoin="round" /><circle cx="6" cy="18" r="3" /><circle cx="16" cy="16" r="3" /><path d="M14 8c1-1 3 0 2 2s-2 2-2 2" strokeLinecap="round" /></svg>;
    case "kpop": return <svg {...common}><path d="M9 18V5l10-2v13" strokeLinecap="round" strokeLinejoin="round" /><circle cx="6" cy="18" r="3" /><circle cx="16" cy="16" r="3" /><path d="M12 8l1.5 1.5L16 8" strokeLinecap="round" strokeLinejoin="round" /><path d="M12 11l1.5 1.5L16 11" strokeLinecap="round" strokeLinejoin="round" /></svg>;
    default: return null;
  }
}
