export function Logo({ size = 40, stacked = false }) {
  return (
    <div
      className="flex items-center"
      style={{ gap: stacked ? 0 : 13, flexDirection: stacked ? "column" : "row" }}
    >
      <svg width={size} height={size} viewBox="0 0 120 120" aria-hidden="true">
        <defs>
          <linearGradient id="goldGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#e7c873" />
            <stop offset="0.5" stopColor="#b8923f" />
            <stop offset="1" stopColor="#8a6c2a" />
          </linearGradient>
        </defs>
        <circle cx="60" cy="60" r="56" fill="none" stroke="url(#goldGrad)" strokeWidth="2.5" />
        <circle cx="60" cy="60" r="50" fill="none" stroke="url(#goldGrad)" strokeWidth="1" opacity="0.5" />
        <path d="M60 32 L40 86" fill="none" stroke="url(#goldGrad)" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M60 32 L80 86" fill="none" stroke="url(#goldGrad)" strokeWidth="4.5" strokeLinecap="round" />
        <circle cx="60" cy="32" r="4.5" fill="url(#goldGrad)" />
        <path d="M34 64 L60 90 L86 64" fill="none" stroke="url(#goldGrad)" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
        <text x="60" y="72" textAnchor="middle" fontSize="22" fill="url(#goldGrad)" fontFamily="Georgia, serif" fontWeight="700">G</text>
      </svg>
      <div style={{ lineHeight: 1, textAlign: stacked ? "center" : "left", marginTop: stacked ? 10 : 0 }}>
        <div className="font-serif font-bold text-parchment" style={{ fontSize: stacked ? 26 : 21, letterSpacing: stacked ? 5 : 3 }}>
          TEMPLE
        </div>
        <div className="font-serif font-bold text-gold" style={{ fontSize: stacked ? 26 : 21, letterSpacing: stacked ? 8 : 5 }}>
          REGALIA
        </div>
        {stacked && (
          <div className="text-slate2 uppercase" style={{ fontSize: 10.5, letterSpacing: 3, marginTop: 8 }}>
            By Masons · For Masons
          </div>
        )}
      </div>
    </div>
  );
}
