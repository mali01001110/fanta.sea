import { useEffect } from 'react';
import { useMotionValue, useSpring, type MotionValue } from 'motion/react';

interface PointerParallax {
  /** Smoothed pointer position, -1 (left/top) … 1 (right/bottom). */
  x: MotionValue<number>;
  y: MotionValue<number>;
}

/**
 * Window-level pointer tracking for layered parallax.
 * Disabled (stays at 0) when `enabled` is false, e.g. on touch devices or with reduced motion.
 */
export function usePointerParallax(enabled: boolean): PointerParallax {
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 60, damping: 18, mass: 0.6 });
  const y = useSpring(rawY, { stiffness: 60, damping: 18, mass: 0.6 });

  useEffect(() => {
    if (!enabled) {
      rawX.set(0);
      rawY.set(0);
      return;
    }
    const onMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return;
      rawX.set((event.clientX / window.innerWidth) * 2 - 1);
      rawY.set((event.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [enabled, rawX, rawY]);

  return { x, y };
}
