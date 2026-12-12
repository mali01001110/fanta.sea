import { useRef, type ReactNode } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';
import { duration, ease } from './tokens';
import './motion.css';

export type RevealDirection = 'up' | 'down' | 'left' | 'right' | 'arch';

/** Closed and open clip shapes. Each pair shares one structure so Motion can interpolate it. */
const CLIPS: Record<RevealDirection, [string, string]> = {
  up: ['inset(100% 0% 0% 0%)', 'inset(0% 0% 0% 0%)'],
  down: ['inset(0% 0% 100% 0%)', 'inset(0% 0% 0% 0%)'],
  left: ['inset(0% 0% 0% 100%)', 'inset(0% 0% 0% 0%)'],
  right: ['inset(0% 100% 0% 0%)', 'inset(0% 0% 0% 0%)'],
  arch: ['inset(55% 30% 0% 30% round 50% 50% 0% 0%)', 'inset(0% 0% 0% 0% round 0% 0% 0% 0%)'],
};

interface ClipRevealProps {
  children: ReactNode;
  direction?: RevealDirection;
  className?: string;
  delay?: number;
  /** Counter-scale applied to the content while the curtain opens ("settle"). */
  settle?: boolean;
}

/**
 * A one-shot curtain: the clip opens in a direction while the content settles from a slight zoom.
 * Visibility is observed on the unclipped wrapper: Chrome's IntersectionObserver measures a target
 * after its own clip-path, so a fully closed curtain would never report itself as visible.
 * One-shot paint on a single element is acceptable (ECC fixing-motion-performance §2).
 * Reduced motion: shown immediately.
 */
export function ClipReveal({ children, direction = 'up', className, delay = 0, settle = true }: ClipRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion() ?? false;
  const inView = useInView(ref, { once: true, amount: 0.2 });
  const [closed, open] = CLIPS[direction];

  if (reduce) return <div className={`clip-reveal ${className ?? ''}`}>{children}</div>;

  return (
    <div ref={ref} className={`clip-reveal ${className ?? ''}`}>
      <motion.div
        className="clip-reveal__clip"
        initial={{ clipPath: closed }}
        animate={inView ? { clipPath: open } : undefined}
        transition={{ duration: duration.cinematic, ease: ease.tide, delay }}
      >
        {settle ? (
          <motion.div
            className="clip-reveal__settle"
            initial={{ scale: 1.18 }}
            animate={inView ? { scale: 1 } : undefined}
            transition={{ duration: duration.epic, ease: ease.out, delay }}
          >
            {children}
          </motion.div>
        ) : (
          children
        )}
      </motion.div>
    </div>
  );
}
