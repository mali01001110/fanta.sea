import type { RefObject } from 'react';
import { useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react';

type ScrollOffset = NonNullable<Parameters<typeof useScroll>[0]>['offset'];

/**
 * Scroll-linked travel for one layer, as a motion value (no React renders per frame).
 * `range` is [from, to] in px, or strings such as ['-8%', '8%']. Returns 0 under reduced motion.
 */
export function useParallax<T extends number | string>(
  ref: RefObject<HTMLElement | null>,
  range: [T, T],
  offset: ScrollOffset = ['start end', 'end start'],
): MotionValue<T> {
  const reduce = useReducedMotion() ?? false;
  const { scrollYProgress } = useScroll({ target: ref, offset });
  const still = (typeof range[0] === 'number' ? 0 : '0%') as T;
  return useTransform(scrollYProgress, [0, 1], reduce ? [still, still] : range);
}
