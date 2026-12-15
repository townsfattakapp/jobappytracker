/**
 * Subtle, restrained architectural backdrop.
 * Provides quiet structural depth without sci-fi text, neon glows, or visual clutter.
 */
export function GlobalAmbientArt() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 overflow-hidden select-none -z-10 opacity-35 dark:opacity-40"
    >
      <svg
        className="w-full h-full text-foreground/30"
        viewBox="0 0 1440 900"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMin slice"
      >
        <defs>
          <radialGradient id="amb-glow-top" cx="50%" cy="0%" r="55%">
            <stop offset="0%" stopColor="#2f9e94" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </radialGradient>
          <pattern id="amb-grid-dots" width="32" height="32" patternUnits="userSpaceOnUse">
            <circle cx="16" cy="16" r="0.65" fill="currentColor" fillOpacity="0.14" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#amb-glow-top)" />
        <rect width="100%" height="100%" fill="url(#amb-grid-dots)" />
      </svg>
    </div>
  )
}
