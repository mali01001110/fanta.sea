import { useCallback, useEffect, useState } from 'react';
import type { PanInfo } from 'motion/react';

/** Explicit swipe thresholds (ECC motion-advanced: never infer intent from velocity alone). */
const SWIPE_OFFSET = 70;
const SWIPE_VELOCITY = 500;

/** Wrap an index into [0, length). */
export function wrapIndex(index: number, length: number): number {
  return ((index % length) + length) % length;
}

/** Returns a drag-end handler that steps on a deliberate horizontal swipe. */
export function swipeToStep(step: (delta: number) => void) {
  return (_: unknown, info: PanInfo) => {
    if (info.offset.x < -SWIPE_OFFSET || (info.offset.x < -20 && info.velocity.x < -SWIPE_VELOCITY)) step(1);
    else if (info.offset.x > SWIPE_OFFSET || (info.offset.x > 20 && info.velocity.x > SWIPE_VELOCITY)) step(-1);
  };
}

/** Left and right arrow keys call `step` while `active`. */
export function useArrowKeys(active: boolean, step: (delta: number) => void): void {
  useEffect(() => {
    if (!active) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') step(1);
      else if (event.key === 'ArrowLeft') step(-1);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [active, step]);
}

interface Carousel {
  /** null while closed (e.g. a lightbox that isn't open). */
  index: number | null;
  /** +1 forwards, -1 backwards: drives directional transitions. */
  direction: number;
  open: (index: number) => void;
  close: () => void;
  step: (delta: number) => void;
  select: (index: number) => void;
}

/** Stepping, direction and open/close state shared by the lightbox and the guardian lore modal. */
export function useCarousel(length: number): Carousel {
  const [index, setIndex] = useState<number | null>(null);
  const [direction, setDirection] = useState(1);

  const open = useCallback((next: number) => {
    setDirection(1);
    setIndex(next);
  }, []);
  const close = useCallback(() => setIndex(null), []);
  const step = useCallback(
    (delta: number) => {
      setDirection(delta >= 0 ? 1 : -1);
      setIndex((current) => (current === null ? current : wrapIndex(current + delta, length)));
    },
    [length],
  );
  const select = useCallback(
    (next: number) => {
      setDirection(index === null || next >= index ? 1 : -1);
      setIndex(next);
    },
    [index],
  );

  useArrowKeys(index !== null, step);

  return { index, direction, open, close, step, select };
}
