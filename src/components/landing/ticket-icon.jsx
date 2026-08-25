export default function TicketIcon({ className = "h-8 w-8", gradientId = "ticketIconGrad" }) {
  return (
    <svg viewBox="0 0 60 76" fill="none" className={className}>
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="var(--gf-teal)" />
          <stop offset="100%" stopColor="var(--gf-lime)" />
        </linearGradient>
      </defs>
      <path
        d="M14 4 H38 a6 6 0 0 1 6 6 v6 a4 4 0 0 0 0 8 v14 a6 6 0 0 1 -1.76 4.24 L27 58 L8 39 V12 a8 8 0 0 1 8 -8 Z"
        stroke={`url(#${gradientId})`}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path d="M22 47 a3 3 0 0 0 0 6" stroke={`url(#${gradientId})`} strokeWidth="2.4" strokeLinecap="round" />
      <path d="M16 20 L24 20 M16 26 L22 26" stroke={`url(#${gradientId})`} strokeWidth="2.4" strokeLinecap="round" />
      <path d="M14 38 h.01 M19 38 h.01 M24 38 h.01" stroke={`url(#${gradientId})`} strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}