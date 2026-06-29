export function Art({ kind, h = 180 }) {
  const G = "url(#g2)";
  const art = {
    apron: (
      <g stroke={G} strokeWidth="2.5" fill="none">
        <path d="M105 70 h90 v55 a45 45 0 0 1 -90 0 z" fill="#11203a" />
        <path d="M105 70 l45 -28 l45 28" fill="#11203a" />
        <circle cx="125" cy="120" r="6" /><circle cx="175" cy="120" r="6" /><circle cx="150" cy="150" r="6" />
        <path d="M95 72 h110" strokeWidth="4" />
        <path d="M150 42 l-6 10 h12 z" fill={G} />
      </g>
    ),
    jewel: (
      <g stroke={G} strokeWidth="2.5" fill="none">
        <path d="M120 55 h60 l-6 14 h-48 z" fill="#11203a" />
        <path d="M150 80 l40 35 l-40 35 l-40 -35 z" fill="#11203a" />
        <path d="M150 95 l24 20 l-24 20 l-24 -20 z" />
        <circle cx="150" cy="115" r="6" fill={G} />
        <path d="M126 69 l24 11 l24 -11" strokeWidth="2" />
      </g>
    ),
    collar: (
      <g stroke={G} strokeWidth="2.5" fill="none">
        <path d="M90 60 q60 70 0 110" fill="#11203a" />
        <path d="M210 60 q-60 70 0 110" fill="#11203a" />
        <path d="M90 60 q60 40 120 0" strokeWidth="4" />
        <path d="M150 150 l-12 18 h24 z" fill={G} />
        <circle cx="150" cy="120" r="9" /><path d="M150 111 v18 M141 120 h18" strokeWidth="1.5" />
      </g>
    ),
    gavel: (
      <g stroke={G} strokeWidth="2.5" fill="none">
        <rect x="96" y="92" width="70" height="34" rx="6" fill="#11203a" />
        <rect x="120" y="120" width="14" height="60" rx="6" fill="#11203a" transform="rotate(20 127 150)" />
        <path d="M96 100 h70 M96 118 h70" strokeWidth="1.5" />
        <rect x="180" y="150" width="46" height="14" rx="3" fill="#11203a" />
      </g>
    ),
    cushion: (
      <g stroke={G} strokeWidth="2.5" fill="none">
        <rect x="95" y="80" width="110" height="70" rx="14" fill="#11203a" />
        <path d="M95 95 h110 M95 135 h110" strokeWidth="1.2" opacity="0.6" />
        {[95, 205].map((x) =>
          [80, 150].map((y) => (
            <g key={`${x}-${y}`}>
              <circle cx={x} cy={y} r="5" fill={G} />
              <path d={`M${x} ${y} v14`} />
            </g>
          ))
        )}
        <path d="M150 100 l-10 15 h20 z" fill={G} />
      </g>
    ),
    banner: (
      <g stroke={G} strokeWidth="2.5" fill="none">
        <path d="M105 60 h90 v85 l-45 -18 l-45 18 z" fill="#11203a" />
        <circle cx="150" cy="98" r="20" />
        <path d="M150 84 l-12 30 M150 84 l12 30 M134 110 l16 14 l16 -14" strokeWidth="2" />
        <path d="M105 60 h90" strokeWidth="4" />
      </g>
    ),
  };

  return (
    <svg width="100%" height={h} viewBox="0 0 300 220" preserveAspectRatio="xMidYMid meet" style={{ display: "block" }}>
      <defs>
        <radialGradient id="panelG" cx="50%" cy="42%" r="70%">
          <stop offset="0" stopColor="#1d2333" />
          <stop offset="1" stopColor="#0c0f17" />
        </radialGradient>
        <linearGradient id="g2" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#e7c873" />
          <stop offset="1" stopColor="#9a7a32" />
        </linearGradient>
      </defs>
      <rect width="300" height="220" fill="url(#panelG)" />
      {art[kind] || art.apron}
    </svg>
  );
}
