/**
 * Motion tokens for the "Tidal Atlas" (ECC motion-foundations: no inline durations, eases or springs).
 * Signature eases:
 * - `out`  : entrances that settle (headings, plates arriving).
 * - `tide` : symmetric curtains and masks (clip-path reveals, overlay open/close).
 */
export const ease = {
  out: [0.22, 1, 0.36, 1],
  tide: [0.65, 0, 0.35, 1],
  sharp: [0.4, 0, 0.2, 1],
} as const;

export const duration = {
  instant: 0.08,
  fast: 0.18,
  normal: 0.35,
  slow: 0.6,
  crawl: 1,
  cinematic: 1.4,
  /** Long settles for large imagery (Ken Burns, hero plate). */
  epic: 2.2,
} as const;

export const stagger = {
  /** Word-by-word heading rise (ECC: 0.05–0.10 s). */
  words: 0.06,
  /** Lists and groups. */
  items: 0.08,
} as const;

export const springs = {
  snappy: { type: 'spring', stiffness: 300, damping: 30 },
  gentle: { type: 'spring', stiffness: 120, damping: 20 },
  release: { type: 'spring', stiffness: 200, damping: 20, restDelta: 0.001 },
  /** Pointer followers (cursor ring, magnetic buttons). */
  follow: { stiffness: 220, damping: 24, mass: 0.5 },
  /** Scroll progress smoothing. */
  progress: { stiffness: 120, damping: 30, restDelta: 0.001 },
} as const;

/** Offsets for directional entrances, in px. */
export const distance = {
  sm: 8,
  md: 16,
  lg: 32,
  xl: 64,
} as const;
