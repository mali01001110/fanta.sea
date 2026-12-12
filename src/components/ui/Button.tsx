import type { PointerEvent, ReactNode } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import { springs } from '../../motion/tokens';
import './ui.css';

type Variant = 'gilded' | 'ghost' | 'link';

interface ButtonProps {
  children: ReactNode;
  variant?: Variant;
  onClick?: () => void;
  href?: string;
  icon?: ReactNode;
  className?: string;
  ariaPressed?: boolean;
  ariaLabel?: string;
  ariaControls?: string;
  ariaExpanded?: boolean;
  /** Label for the follower cursor ring (desktop only). */
  cursor?: string;
  /** Lean toward the pointer (fine pointer, no reduced motion). */
  magnetic?: boolean;
}

const MAGNET_PULL = 0.28;
const MAGNET_MAX = 10;

/**
 * Atlas button. The label rolls on hover (a duplicate rises into place); `gilded` and `ghost`
 * can lean toward the pointer. The rolled duplicate is aria-hidden, so the name is read once.
 */
export function Button({
  children,
  variant = 'gilded',
  onClick,
  href,
  icon,
  className,
  ariaPressed,
  ariaLabel,
  ariaControls,
  ariaExpanded,
  cursor,
  magnetic = variant !== 'link',
}: ButtonProps) {
  const reduce = useReducedMotion() ?? false;
  const finePointer = useMediaQuery('(hover: hover) and (pointer: fine)');
  const canPull = magnetic && finePointer && !reduce;

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, springs.follow);
  const y = useSpring(rawY, springs.follow);

  const onPointerMove = (event: PointerEvent<HTMLElement>) => {
    if (!canPull) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const dx = (event.clientX - (rect.left + rect.width / 2)) * MAGNET_PULL;
    const dy = (event.clientY - (rect.top + rect.height / 2)) * MAGNET_PULL;
    rawX.set(Math.max(-MAGNET_MAX, Math.min(MAGNET_MAX, dx)));
    rawY.set(Math.max(-MAGNET_MAX, Math.min(MAGNET_MAX, dy)));
  };
  const onPointerLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  const classes = `btn btn--${variant} ${className ?? ''}`;
  const content = (
    <>
      <span className="btn__roll">
        <span className="btn__label">{children}</span>
        <span className="btn__label btn__label--echo" aria-hidden="true">
          {children}
        </span>
      </span>
      {icon ? (
        <span className="btn__icon" aria-hidden="true">
          {icon}
        </span>
      ) : null}
    </>
  );

  const shared = {
    className: classes,
    onClick,
    onPointerMove,
    onPointerLeave,
    style: canPull ? { x, y } : undefined,
    'aria-label': ariaLabel,
    'data-cursor': cursor,
    whileTap: { scale: 0.97 },
    transition: springs.snappy,
  };

  if (href) {
    return (
      <motion.a href={href} {...shared}>
        {content}
      </motion.a>
    );
  }
  return (
    <motion.button type="button" aria-pressed={ariaPressed} aria-controls={ariaControls} aria-expanded={ariaExpanded} {...shared}>
      {content}
    </motion.button>
  );
}
