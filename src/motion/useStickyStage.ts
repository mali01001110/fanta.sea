import type { RefObject } from 'react';
import { useReducedMotion, useScroll, type MotionValue } from 'motion/react';
import { useMediaQuery } from '../hooks/useMediaQuery';

export const STAGE_QUERY = '(min-width: 1000px)';

interface StickyStage {
  /** True when the scroll-driven stage should run: wide viewport and no reduced motion. */
  enabled: boolean;
  /** 0 → 1 while the tall wrapper scrolls past its sticky viewport. */
  progress: MotionValue<number>;
}

/**
 * Progress for a tall wrapper whose child is `position: sticky`. Below 1000 px or under
 * reduced motion, `enabled` is false and the section should render its static layout.
 * The page simply grows taller; wheel and touch input are never intercepted.
 */
export function useStickyStage(ref: RefObject<HTMLElement | null>): StickyStage {
  const reduce = useReducedMotion() ?? false;
  const wide = useMediaQuery(STAGE_QUERY);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  return { enabled: wide && !reduce, progress: scrollYProgress };
}
