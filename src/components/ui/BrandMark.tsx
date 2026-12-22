import { useId } from 'react'

/**
 * Emblem: a « Z » monogram under a four-point star — the zenith — resting on a
 * fine horizon line, inside a seal ring, drawn on a 64×64 grid. The geometry is
 * exported so the PDF card (canvas) draws the very same mark.
 *
 * tone="color" → caramel → camel, for light backgrounds.
 * tone="light" → white → pale sand, for dark backgrounds.
 */

export const MARK_VIEWBOX = '0 0 64 64'
export const MARK_RATIO = 1

/** Stroked parts: [path, stroke width]. */
export const MARK_STROKES: [string, number][] = [
  // Seal ring
  ['M32 1.6a30.4 30.4 0 1 0 0.001 0Z', 1.3],
  // Horizon line under the monogram
  ['M24.5 51.2H39.5', 1.1],
]
/** Filled parts. */
export const MARK_FILLS: string[] = [
  // Four-point star at the zenith
  'M32 9.6Q32.7 13.6 36.6 14.3Q32.7 15 32 19Q31.3 15 27.4 14.3Q31.3 13.6 32 9.6Z',
  // « Z » monogram: top bar, diagonal, bottom bar (one closed outline)
  'M21.5 23.5H42.5V26.9L27.6 43.6H42.5V47H21.5V43.6L36.4 26.9H21.5Z',
]

export const MARK_COLORS = {
  color: { from: '#53382A', to: '#B38A63' },
  light: { from: '#FFFFFF', to: '#EBD9C6' },
}

export default function BrandMark({
  tone = 'color',
  className = '',
  size,
}: {
  tone?: 'color' | 'light'
  className?: string
  /** Width in px. Omit to size with CSS. */
  size?: number
}) {
  const uid = useId().replace(/:/g, '')
  const c = MARK_COLORS[tone === 'light' ? 'light' : 'color']
  const fill = `url(#mk-${uid})`
  return (
    <svg viewBox={MARK_VIEWBOX} className={className} width={size} height={size} aria-hidden>
      <defs>
        <linearGradient id={`mk-${uid}`} gradientUnits="userSpaceOnUse" x1="10" y1="4" x2="54" y2="60">
          <stop offset="0" stopColor={c.from} />
          <stop offset="1" stopColor={c.to} />
        </linearGradient>
      </defs>
      {MARK_STROKES.map(([d, w]) => (
        <path key={d} d={d} fill="none" stroke={fill} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />
      ))}
      {MARK_FILLS.map((d) => (
        <path key={d} d={d} fill={fill} />
      ))}
    </svg>
  )
}
