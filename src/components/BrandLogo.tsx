import { useId } from 'react'

interface BrandLogoProps {
  /** Pixel size of the square mark. */
  size?: number
  /** Show the "Prep / by EVOLW" wordmark next to the mark. */
  wordmark?: boolean
  className?: string
}

/**
 * The Prep by EVOLW mark: a deep teal tile with a "P" monogram and a small marigold dot.
 * Inline SVG so it scales crisply anywhere (sidebar, footer, welcome screens).
 * The same artwork lives in /public/favicon.svg and /public/logo.svg.
 */
export function BrandMark({ size = 32, className = '' }: { size?: number; className?: string }) {
  const id = useId().replace(/:/g, '')
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`${id}-g`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#0e3437" />
          <stop offset="1" stopColor="#19676b" />
        </linearGradient>
        <linearGradient id={`${id}-a`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f6bf5e" />
          <stop offset="1" stopColor="#e8922a" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="14" fill={`url(#${id}-g)`} />
      <rect x="1.5" y="1.5" width="61" height="61" rx="12.5" fill="none" stroke="#4fbaac" strokeOpacity="0.4" strokeWidth="1.5" />
      <path d="M22 47V17h13.5a10.5 10.5 0 0 1 0 21H22" fill="none" stroke="#fbf8f2" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="42" y="40" width="8" height="8" rx="2.5" fill={`url(#${id}-a)`} />
    </svg>
  )
}

export default function BrandLogo({ size = 32, wordmark = true, className = '' }: BrandLogoProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <BrandMark size={size} className="shrink-0 shadow-sm" />
      {wordmark && (
        <span className="flex flex-col leading-none">
          <span className="font-display font-extrabold tracking-tight text-xl text-foreground">Prep</span>
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">by EVOLW</span>
        </span>
      )}
    </span>
  )
}
