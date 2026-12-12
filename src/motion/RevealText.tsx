import { motion, type Variants } from 'motion/react';
import { duration, ease, stagger } from './tokens';
import './motion.css';

type Tag = 'h1' | 'h2' | 'h3' | 'p' | 'span';

interface RevealTextProps {
  /**
   * Text to reveal. `\n` starts a new line; words wrapped in `*asterisks*` are set in italic emphasis.
   * Example: "Kingdom of the\n*Twin* Suns".
   */
  text: string;
  as?: Tag;
  id?: string;
  className?: string;
  /** Optional class per line, by index (e.g. to size the first line smaller). */
  lineClassNames?: string[];
  delay?: number;
  /** "view" reveals once when scrolled into view; "mount" plays immediately. */
  trigger?: 'view' | 'mount';
}

const container: Variants = {
  hidden: {},
  shown: (delay: number) => ({ transition: { staggerChildren: stagger.words, delayChildren: delay } }),
};

const word: Variants = {
  hidden: { y: '108%' },
  shown: { y: '0%', transition: { duration: duration.crawl, ease: ease.out } },
};

/**
 * Masked word-by-word rise. Screen readers get the plain sentence once; the animated
 * split copy is aria-hidden. With reduced motion, Motion skips the transform (words appear in place).
 */
export function RevealText({ text, as = 'h2', id, className, lineClassNames, delay = 0, trigger = 'view' }: RevealTextProps) {
  const MotionTag = motion[as];
  const plain = text.replace(/\*/g, '').replace(/\n/g, ' ');
  const lines = text.split('\n');

  const play = trigger === 'mount' ? { animate: 'shown' } : { whileInView: 'shown', viewport: { once: true, amount: 0.5 } };

  return (
    <MotionTag id={id} className={`reveal-text ${className ?? ''}`} initial="hidden" custom={delay} variants={container} {...play}>
      <span className="visually-hidden">{plain}</span>
      <span aria-hidden="true" className="reveal-text__lines">
        {lines.map((line, lineIndex) => (
          <span key={lineIndex} className={`reveal-text__line ${lineClassNames?.[lineIndex] ?? ''}`}>
            {line.split(' ').filter(Boolean).map((raw, wordIndex) => {
              const emphasis = raw.startsWith('*') && raw.endsWith('*');
              const label = raw.replace(/\*/g, '');
              return (
                <span key={wordIndex} className="reveal-text__mask">
                  <motion.span className={`reveal-text__word ${emphasis ? 'is-em' : ''}`} variants={word}>
                    {label}
                  </motion.span>
                </span>
              );
            })}
          </span>
        ))}
      </span>
    </MotionTag>
  );
}
