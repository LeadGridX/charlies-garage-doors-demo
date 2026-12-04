/* Simple SVG placeholder illustrations (no images, no AI art). All decorative → aria-hidden. */

/** Sectional garage door: `panels` rows with window slits on the top row. */
export function DoorArt({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 300" className={className} aria-hidden="true" preserveAspectRatio="none">
      <rect width="400" height="300" fill="#8fa3b8" />
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <rect x="6" y={6 + i * 73} width="388" height="67" rx="5" fill={i % 2 ? "#a7b8ca" : "#b9c8d8"} stroke="#5b6f84" strokeWidth="2" />
          <rect x="22" y={16 + i * 73} width="356" height="47" rx="3" fill="none" stroke="#7d92a8" strokeWidth="1.5" />
        </g>
      ))}
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={40 + i * 85} y="18" width="62" height="22" rx="3" fill="#2a3a4c" opacity="0.85" />
      ))}
      <circle cx="200" cy="262" r="6" fill="#3b4b5d" />
    </svg>
  );
}

/** Torsion spring: coils on a shaft, drawn as a wheel so rotation is visible. */
export function SpringArt({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
      <circle cx="60" cy="60" r="52" fill="none" stroke="#ffb300" strokeWidth="6" strokeDasharray="10 6" />
      <circle cx="60" cy="60" r="38" fill="none" stroke="#e69500" strokeWidth="5" strokeDasharray="8 6" />
      <circle cx="60" cy="60" r="24" fill="#223041" stroke="#ffb300" strokeWidth="3" />
      {[0, 60, 120].map((a) => (
        <line key={a} x1="60" y1="60" x2="60" y2="14" stroke="#ffb300" strokeWidth="4" strokeLinecap="round" transform={`rotate(${a} 60 60)`} />
      ))}
      <circle cx="60" cy="60" r="7" fill="#ffb300" />
    </svg>
  );
}

const stroke = { stroke: "#ffb300", strokeWidth: 5, fill: "none", strokeLinecap: "round" as const };

export function BrokenSpringArt({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 260" className={className} aria-hidden="true">
      <rect x="20" y="120" width="360" height="16" rx="8" fill="#334559" />
      <path d="M40 128 q14 -44 28 0 t28 0 t28 0 t28 0 t28 0" {...stroke} />
      <path d="M268 128 l14 -34 l8 34 l16 -28" {...stroke} stroke="#ff5a4d" />
      <path d="M318 128 q14 40 28 0 t28 0" {...stroke} />
      <g stroke="#ff5a4d" strokeWidth="4" strokeLinecap="round">
        <path d="M300 60 l10 22 M330 70 l-8 22 M270 66 l4 20" />
      </g>
      <text x="200" y="215" textAnchor="middle" fill="#9fb2c6" fontSize="18" fontWeight="700">SNAP!</text>
    </svg>
  );
}

export function OffTrackArt({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 260" className={className} aria-hidden="true">
      <rect x="60" y="20" width="14" height="220" fill="#334559" />
      <rect x="326" y="20" width="14" height="220" fill="#334559" />
      <rect x="74" y="60" width="252" height="40" fill="#a7b8ca" stroke="#5b6f84" strokeWidth="2" />
      <g transform="rotate(-9 200 150)">
        <rect x="74" y="110" width="252" height="40" fill="#b9c8d8" stroke="#5b6f84" strokeWidth="2" />
        <rect x="74" y="150" width="252" height="40" fill="#a7b8ca" stroke="#5b6f84" strokeWidth="2" />
      </g>
      <circle cx="326" cy="98" r="9" fill="#ff5a4d" />
      <path d="M326 98 l24 18" stroke="#ff5a4d" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

export function OpenerArt({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 260" className={className} aria-hidden="true">
      <rect x="120" y="40" width="160" height="70" rx="12" fill="#334559" stroke="#ffb300" strokeWidth="4" />
      <circle cx="160" cy="75" r="14" fill="#ff5a4d" />
      <rect x="190" y="68" width="70" height="14" rx="4" fill="#223041" />
      <path d="M200 110 v90" stroke="#5b6f84" strokeWidth="8" />
      <rect x="150" y="196" width="100" height="22" rx="4" fill="#a7b8ca" />
      <path d="M312 70 l-14 28 h20 l-14 30" stroke="#ffb300" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <text x="200" y="244" textAnchor="middle" fill="#9fb2c6" fontSize="16" fontWeight="700">NO POWER / NO RESPONSE</text>
    </svg>
  );
}
