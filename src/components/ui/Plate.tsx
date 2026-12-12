import { useRef, type CSSProperties, type ReactNode } from 'react';
import { motion, type MotionValue } from 'motion/react';
import { SmartImage } from './SmartImage';
import { ClipReveal, type RevealDirection } from '../../motion/ClipReveal';
import { useParallax } from '../../motion/useParallax';
import type { AssetKey } from '../../types/content';
import './plate.css';

export type PlateShape = 'rect' | 'arch' | 'porthole' | 'tall' | 'wave' | 'full';
export type PlateGrade = 'none' | 'navy' | 'dusk' | 'veil';

interface PlateProps {
  asset: AssetKey;
  shape?: PlateShape;
  grade?: PlateGrade;
  /** Inner image travel on scroll in px (depth inside the mask). 0 disables. */
  depth?: number;
  /** Externally driven inner travel (e.g. a horizontal filmstrip). Overrides `depth`. */
  innerX?: MotionValue<string>;
  /** Offset gold hairline frame behind the plate. */
  frame?: boolean;
  reveal?: RevealDirection | false;
  revealDelay?: number;
  className?: string;
  style?: CSSProperties;
  sizes?: string;
  priority?: boolean;
  alt?: string;
  /** Label for the follower cursor ring. */
  cursor?: string;
  children?: ReactNode;
}

/**
 * An art-directed image "plate": a shaped mask, depth parallax inside the mask, an optional
 * grade (navy duotone, dusk), an offset gold hairline frame and an optional curtain reveal.
 */
export function Plate({
  asset,
  shape = 'rect',
  grade = 'none',
  depth = 0,
  innerX,
  frame = false,
  reveal = false,
  revealDelay = 0,
  className,
  style,
  sizes,
  priority,
  alt,
  cursor,
  children,
}: PlateProps) {
  const ref = useRef<HTMLElement>(null);
  const y = useParallax(ref, [-depth, depth]);
  const innerStyle = innerX ? { x: innerX } : depth ? { y } : undefined;

  const media = (
    <div className="plate__mask">
      <motion.div className={`plate__inner ${depth || innerX ? 'has-depth' : ''}`} style={innerStyle}>
        <SmartImage asset={asset} className="plate__img" sizes={sizes} priority={priority} alt={alt} />
      </motion.div>
      {grade !== 'none' ? <span className={`plate__grade plate__grade--${grade}`} aria-hidden="true" /> : null}
    </div>
  );

  return (
    <figure ref={ref} className={`plate plate--${shape} ${className ?? ''}`} style={style} data-cursor={cursor}>
      {frame ? <span className="plate__frame" aria-hidden="true" /> : null}
      {reveal ? (
        <ClipReveal direction={reveal} delay={revealDelay} className="plate__reveal" settle={false}>
          {media}
        </ClipReveal>
      ) : (
        media
      )}
      {children}
    </figure>
  );
}
