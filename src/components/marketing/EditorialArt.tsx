/**
 * Bespoke multi-tone editorial vector illustrations.
 * Engineered to adapt cleanly to light/dark surfaces with crisp retina lines
 * and warm cobalt, amber, emerald, and indigo accents.
 */

export function HeadlineSwoosh() {
  return (
    <svg
      className="lp-headline-swoosh"
      viewBox="0 0 260 16"
      fill="none"
      aria-hidden="true"
      preserveAspectRatio="none"
    >
      <path
        d="M3 12.5C68 4.2 178 2.8 257 9.5"
        stroke="url(#swoosh-grad)"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <defs>
        <linearGradient id="swoosh-grad" x1="0" y1="0" x2="260" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#3b82f6" />
          <stop offset="55%" stopColor="#6366f1" />
          <stop offset="100%" stopColor="#f59e0b" />
        </linearGradient>
      </defs>
    </svg>
  )
}

export function SpotResumeArt() {
  return (
    <svg className="lp-spot-svg" viewBox="0 0 180 100" fill="none" aria-hidden="true">
      {/* Back sheet */}
      <rect x="24" y="12" width="84" height="76" rx="8" className="lp-art-sheet-back" strokeWidth="1.5" />
      {/* Front resume sheet */}
      <rect x="14" y="18" width="88" height="72" rx="8" className="lp-art-sheet" strokeWidth="1.5" />
      <rect x="24" y="28" width="34" height="6" rx="3" fill="#3b82f6" fillOpacity="0.85" />
      <rect x="24" y="40" width="64" height="4" rx="2" className="lp-art-muted-bar" />
      <rect x="24" y="49" width="48" height="4" rx="2" className="lp-art-muted-bar" />
      {/* Highlighted ATS fix row */}
      <rect x="22" y="59" width="72" height="14" rx="4" fill="#f59e0b" fillOpacity="0.16" stroke="#f59e0b" strokeOpacity="0.55" strokeWidth="1" />
      <rect x="27" y="64" width="42" height="4" rx="2" fill="#f59e0b" />
      {/* Match pill */}
      <rect x="92" y="34" width="74" height="44" rx="10" className="lp-art-card" stroke="#10b981" strokeOpacity="0.55" strokeWidth="1.5" />
      <circle cx="110" cy="56" r="10" fill="#10b981" fillOpacity="0.18" />
      <path d="M105.5 56.2l3 3 6-6" stroke="#10b981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="125" y="49" width="30" height="5" rx="2.5" fill="#10b981" />
      <rect x="125" y="58" width="22" height="4" rx="2" className="lp-art-muted-bar" />
    </svg>
  )
}

export function SpotRoadmapArt() {
  return (
    <svg className="lp-spot-svg" viewBox="0 0 180 100" fill="none" aria-hidden="true">
      {/* Spaced repetition path curve */}
      <path
        d="M28 70 C58 70, 56 32, 90 32 C124 32, 122 54, 152 24"
        stroke="url(#road-grad)"
        strokeWidth="2.5"
        strokeDasharray="4 4"
        strokeLinecap="round"
      />
      <defs>
        <linearGradient id="road-grad" x1="28" y1="70" x2="152" y2="24" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#3b82f6" />
          <stop offset="60%" stopColor="#818cf8" />
          <stop offset="100%" stopColor="#10b981" />
        </linearGradient>
      </defs>
      {/* Day 1 node card */}
      <rect x="12" y="52" width="44" height="34" rx="7" className="lp-art-sheet" stroke="#3b82f6" strokeOpacity="0.5" strokeWidth="1.4" />
      <circle cx="28" cy="70" r="5" fill="#3b82f6" />
      <rect x="20" y="59" width="26" height="4" rx="2" className="lp-art-muted-bar" />
      {/* Day 7 node card */}
      <rect x="68" y="16" width="46" height="36" rx="7" className="lp-art-sheet" stroke="#818cf8" strokeOpacity="0.55" strokeWidth="1.4" />
      <circle cx="90" cy="32" r="5.5" fill="#818cf8" />
      <rect x="76" y="42" width="30" height="4" rx="2" fill="#818cf8" fillOpacity="0.7" />
      {/* Offer Ready milestone */}
      <rect x="128" y="12" width="40" height="34" rx="8" className="lp-art-card" stroke="#10b981" strokeOpacity="0.65" strokeWidth="1.5" />
      <circle cx="152" cy="24" r="6" fill="#10b981" />
      <path d="M149 24l2 2 4-4" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="135" y="35" width="26" height="4" rx="2" fill="#10b981" fillOpacity="0.8" />
    </svg>
  )
}

export function SpotInterviewArt() {
  return (
    <svg className="lp-spot-svg" viewBox="0 0 180 100" fill="none" aria-hidden="true">
      {/* Architecture mini graph */}
      <rect x="14" y="16" width="70" height="68" rx="9" className="lp-art-sheet" strokeWidth="1.4" />
      <rect x="24" y="26" width="20" height="14" rx="4" fill="#6366f1" fillOpacity="0.22" stroke="#818cf8" strokeWidth="1.2" />
      <rect x="54" y="26" width="20" height="14" rx="4" fill="#3b82f6" fillOpacity="0.22" stroke="#3b82f6" strokeWidth="1.2" />
      <rect x="39" y="58" width="22" height="14" rx="4" fill="#10b981" fillOpacity="0.22" stroke="#10b981" strokeWidth="1.2" />
      <path d="M44 33h10M34 40l12 18M64 40L52 58" stroke="#64748b" strokeWidth="1.3" strokeLinecap="round" />
      {/* Voice waveform & rubric card */}
      <rect x="92" y="22" width="74" height="56" rx="10" className="lp-art-card" stroke="#3b82f6" strokeOpacity="0.5" strokeWidth="1.4" />
      {/* Waveform bars */}
      <rect x="104" y="44" width="4" height="14" rx="2" fill="#3b82f6" />
      <rect x="112" y="36" width="4" height="30" rx="2" fill="#6366f1" />
      <rect x="120" y="40" width="4" height="22" rx="2" fill="#3b82f6" />
      <rect x="128" y="33" width="4" height="36" rx="2" fill="#f59e0b" />
      <rect x="136" y="42" width="4" height="18" rx="2" fill="#10b981" />
      <rect x="144" y="38" width="4" height="26" rx="2" fill="#10b981" />
      <rect x="152" y="46" width="4" height="10" rx="2" fill="#3b82f6" fillOpacity="0.7" />
    </svg>
  )
}
