import { useCallback, useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from 'motion/react';
import { X } from 'lucide-react';
import { SmartImage } from '../ui/SmartImage';
import { BRAND, TAGLINE, chapterOf, chapters } from '../../data/content';
import { scrollToSection } from '../../hooks/scrollToSection';
import { useFocusTrap } from '../../hooks/useFocusTrap';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import { duration, ease, springs, stagger } from '../../motion/tokens';
import type { NavId } from '../../types/content';
import './navbar.css';

interface NavbarProps {
  active: NavId | null;
}

/**
 * A quiet bar (wordmark, live chapter indicator, progress hairline) and a full-screen
 * "Index" overlay with a curtain reveal and chapter art previews. The overlay traps focus,
 * closes on Esc and returns focus to the Index button.
 */
export function Navbar({ active }: NavbarProps) {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const [preview, setPreview] = useState<NavId>('hero');
  const overlayRef = useRef<HTMLDivElement>(null);
  const wide = useMediaQuery('(min-width: 1000px)');

  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, springs.progress);
  useMotionValueEvent(scrollY, 'change', (y) => setSolid(y > 40));

  const close = useCallback(() => setOpen(false), []);
  useFocusTrap(overlayRef, open, close);

  const go = (id: NavId) => {
    setOpen(false);
    // Let the focus trap release (and restore focus) before moving focus to the section.
    window.setTimeout(() => scrollToSection(id), 80);
  };

  const current = active ? chapterOf(active) : null;

  return (
    <>
      <header className={`nav ${solid ? 'nav--solid' : ''}`}>
        <div className="nav__inner">
          <a
            className="nav__brand"
            href="#hero"
            onClick={(event) => {
              event.preventDefault();
              go('hero');
            }}
            aria-label={`${BRAND}, back to the overture`}
          >
            <span className="nav__brand-mark" aria-hidden="true" />
            {BRAND}
          </a>

          <div className="nav__chapter" aria-hidden="true">
            <AnimatePresence mode="wait" initial={false}>
              {current ? (
                <motion.span
                  key={current.id}
                  className="nav__chapter-label"
                  initial={{ y: '100%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  exit={{ y: '-100%', opacity: 0 }}
                  transition={{ duration: duration.normal, ease: ease.out }}
                >
                  <em>{current.numeral}</em>
                  {current.title}
                </motion.span>
              ) : null}
            </AnimatePresence>
          </div>

          <button
            type="button"
            className="nav__index"
            aria-expanded={open}
            aria-controls="nav-index"
            onClick={() => {
              setPreview(active ?? 'hero');
              setOpen(true);
            }}
          >
            <span className="nav__index-lines" aria-hidden="true">
              <span />
              <span />
            </span>
            Index
          </button>
        </div>
        <motion.span className="nav__progress" style={{ scaleX: progress }} aria-hidden="true" />
      </header>

      {/* Rendered as a sibling of the header so no ancestor creates a containing block. */}
      <AnimatePresence>
        {open ? (
          <motion.div
            key="index"
            id="nav-index"
            ref={overlayRef}
            className="index"
            role="dialog"
            aria-modal="true"
            aria-label="Chapter index"
            initial={{ clipPath: 'inset(0% 0% 100% 0%)' }}
            animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
            exit={{ clipPath: 'inset(100% 0% 0% 0%)' }}
            transition={{ duration: duration.crawl, ease: ease.tide }}
          >
            <div className="index__top">
              <span className="index__brand">{BRAND}</span>
              <button type="button" className="index__close" onClick={close} aria-label="Close the index">
                <X size={20} aria-hidden="true" />
              </button>
            </div>

            <div className="index__body">
              <nav aria-label="Chapters">
                <motion.ol
                  className="index__list"
                  initial="hidden"
                  animate="shown"
                  variants={{ shown: { transition: { staggerChildren: stagger.items * 0.75, delayChildren: 0.3 } } }}
                >
                  {chapters.map((chapter) => (
                    <li key={chapter.id} className="index__item">
                      <span className="index__mask">
                        <motion.a
                          href={`#${chapter.id}`}
                          className={`index__link ${chapter.id === active ? 'is-current' : ''}`}
                          aria-current={chapter.id === active ? 'location' : undefined}
                          onClick={(event) => {
                            event.preventDefault();
                            go(chapter.id);
                          }}
                          onPointerEnter={() => setPreview(chapter.id)}
                          onFocus={() => setPreview(chapter.id)}
                          variants={{
                            hidden: { y: '110%' },
                            shown: { y: '0%', transition: { duration: duration.crawl, ease: ease.out } },
                          }}
                        >
                          <span className="index__numeral">{chapter.numeral}</span>
                          <span className="index__title">{chapter.title}</span>
                        </motion.a>
                      </span>
                    </li>
                  ))}
                </motion.ol>
              </nav>

              {wide ? (
                <div className="index__preview" aria-hidden="true">
                  <AnimatePresence initial={false}>
                    <motion.div
                      key={preview}
                      className="index__preview-plate"
                      initial={{ clipPath: 'inset(100% 0% 0% 0% round 999px 999px 4px 4px)' }}
                      animate={{ clipPath: 'inset(0% 0% 0% 0% round 999px 999px 4px 4px)' }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: duration.slow + 0.2, ease: ease.tide }}
                    >
                      <SmartImage asset={chapterOf(preview).art} className="index__preview-img" alt="" sizes="30vw" />
                    </motion.div>
                  </AnimatePresence>
                </div>
              ) : null}
            </div>

            <p className="index__foot">
              <span>“{TAGLINE}”</span>
              <span className="index__hint">Esc to close</span>
            </p>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
