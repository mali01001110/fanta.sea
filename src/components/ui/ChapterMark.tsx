import type { ReactNode } from 'react';
import { motion } from 'motion/react';
import { RevealText } from '../../motion/RevealText';
import { duration, ease } from '../../motion/tokens';
import { chapterOf } from '../../data/content';
import type { NavId } from '../../types/content';
import './ui.css';

interface ChapterMarkProps {
  chapter: NavId;
  /** Heading id, referenced by the section's aria-labelledby. */
  id: string;
  /** Heading text: `\n` breaks lines, `*word*` sets italic gold emphasis. */
  title: string;
  lead?: ReactNode;
  align?: 'start' | 'end' | 'center';
  className?: string;
}

/**
 * Chapter opener: Roman numeral and chapter name on a gold hairline, then a masked heading.
 * Replaces the old repeated "0N · Title" heading block.
 */
export function ChapterMark({ chapter, id, title, lead, align = 'start', className }: ChapterMarkProps) {
  const { numeral, title: name } = chapterOf(chapter);
  return (
    <header className={`chapter chapter--${align} ${className ?? ''}`}>
      <motion.p
        className="chapter__mark"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.8 }}
        transition={{ duration: duration.slow, ease: ease.out }}
      >
        <span className="chapter__numeral">{numeral}</span>
        <motion.span
          className="chapter__rule"
          aria-hidden="true"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.8 }}
          transition={{ duration: duration.crawl, ease: ease.tide, delay: 0.1 }}
        />
        <span className="chapter__name">{name}</span>
      </motion.p>
      <RevealText as="h2" id={id} text={title} className="display chapter__title" delay={0.15} />
      {lead ? (
        <motion.p
          className="chapter__lead"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: duration.crawl, ease: ease.out, delay: 0.35 }}
        >
          {lead}
        </motion.p>
      ) : null}
    </header>
  );
}
