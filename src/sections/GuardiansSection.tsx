import { createRef, useMemo, useRef, type RefObject } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react';
import { ChevronLeft, ChevronRight, ScrollText } from 'lucide-react';
import { ChapterMark } from '../components/ui/ChapterMark';
import { SmartImage } from '../components/ui/SmartImage';
import { Modal } from '../components/ui/Modal';
import { Button } from '../components/ui/Button';
import { RevealText } from '../motion/RevealText';
import { useStickyStage } from '../motion/useStickyStage';
import { duration, ease } from '../motion/tokens';
import { swipeToStep, useCarousel } from '../hooks/useCarousel';
import { guardians } from '../data/content';
import type { Guardian } from '../types/content';
import './guardians.css';

const GRADES = ['azure', 'violet', 'dusk'] as const;

/**
 * IV · The Three Wardens. Desktop: three full-viewport panels stack on scroll; each one recedes
 * (scale and dim) as the next slides over it. Mobile and reduced motion: panels in normal flow.
 * "Read the full lore" opens a modal carousel (arrows, swipe, focus trap).
 */
export function GuardiansSection() {
  const carousel = useCarousel(guardians.length);
  const sectionRef = useRef<HTMLElement>(null);
  const { enabled } = useStickyStage(sectionRef);
  // One ref per panel: a panel recedes while the next one covers it.
  const panelRefs = useMemo(() => guardians.map(() => createRef<HTMLLIElement>()), []);

  const current = carousel.index === null ? null : guardians[carousel.index];

  return (
    <section id="guardians" ref={sectionRef} className={`wardens ${enabled ? 'wardens--stage' : 'wardens--static'}`} aria-labelledby="guardians-title">
      <div className="container wardens__intro">
        <ol className="wardens__roster" aria-hidden="true">
          {guardians.map((guardian, index) => (
            <li key={guardian.id}>
              <span className="wardens__roster-num">{String(index + 1).padStart(2, '0')}</span>
              <span className="wardens__roster-name">{guardian.name}</span>
              <span className="wardens__roster-title">{guardian.title}</span>
            </li>
          ))}
        </ol>
        <ChapterMark
          chapter="guardians"
          id="guardians-title"
          title={'Three wardens\nof the *deep*'}
          lead="Three colossal serpents answer the siren crown. Majestic and loyal, they have ringed FANTA.SEA since the island first rose from the waves."
          align="end"
        />
      </div>

      <ol className="wardens__list">
        {guardians.map((guardian, index) => (
          <WardenPanel
            key={guardian.id}
            guardian={guardian}
            index={index}
            panelRef={panelRefs[index]}
            coverRef={panelRefs[index + 1]}
            staged={enabled}
            onOpen={() => carousel.open(index)}
          />
        ))}
      </ol>

      <Modal open={current !== null} onClose={carousel.close} labelledBy="guardian-modal-title">
        {current ? (
          <div className="lore">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={current.id}
                className="lore__grid"
                initial={{ opacity: 0, x: carousel.direction * 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: carousel.direction * -40 }}
                transition={{ duration: duration.normal, ease: ease.out }}
              >
                <motion.div
                  className="lore__media"
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.25}
                  onDragEnd={swipeToStep(carousel.step)}
                  data-cursor="Drag"
                >
                  <SmartImage asset={current.image} className="lore__img" />
                </motion.div>
                <div className="lore__text">
                  <p className="eyebrow">{current.role}</p>
                  <h3 id="guardian-modal-title" className="display lore__title">
                    {current.name}
                    <span>{current.title}</span>
                  </h3>
                  <p className="lore__history">{current.history}</p>
                  <h4 className="lore__subhead">Magical abilities</h4>
                  <ol className="ledger">
                    {current.abilities.map((ability, abilityIndex) => (
                      <li key={ability.name} className="ledger__row">
                        <span className="ledger__num">{String(abilityIndex + 1).padStart(2, '0')}</span>
                        <strong>{ability.name}</strong>
                        <span>{ability.detail}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="lore__nav">
              <button type="button" className="icon-btn" onClick={() => carousel.step(-1)} aria-label="Previous guardian">
                <ChevronLeft size={20} aria-hidden="true" />
              </button>
              <span className="counter" aria-live="polite">
                {(carousel.index ?? 0) + 1} / {guardians.length}
              </span>
              <button type="button" className="icon-btn" onClick={() => carousel.step(1)} aria-label="Next guardian">
                <ChevronRight size={20} aria-hidden="true" />
              </button>
            </div>
          </div>
        ) : null}
      </Modal>
    </section>
  );
}

interface WardenPanelProps {
  guardian: Guardian;
  index: number;
  panelRef: RefObject<HTMLLIElement | null>;
  /** The next panel: as it slides over this one, this one recedes. */
  coverRef?: RefObject<HTMLLIElement | null>;
  staged: boolean;
  onOpen: () => void;
}

function WardenPanel({ guardian, index, panelRef, coverRef, staged, onOpen }: WardenPanelProps) {
  const { scrollYProgress } = useScroll({ target: coverRef ?? panelRef, offset: ['start end', 'start start'] });
  const recede = staged && coverRef !== undefined;
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.9]);
  const dim = useTransform(scrollYProgress, [0, 1], [0, 0.65]);
  const side = index % 2 === 0 ? 'start' : 'end';

  return (
    <li ref={panelRef} className={`warden warden--${side} warden--${GRADES[index % GRADES.length]}`}>
      <motion.article className="warden__inner" style={recede ? { scale } : undefined} aria-labelledby={`warden-${guardian.id}`}>
        <div className="warden__media">
          <SmartImage asset={guardian.image} className="warden__img" sizes="100vw" />
          <span className="warden__grade" aria-hidden="true" />
        </div>

        <div className="warden__content">
          <p className="warden__role">
            <span className="warden__index">{String(index + 1).padStart(2, '0')}</span>
            {guardian.role}
          </p>
          <RevealText as="h3" id={`warden-${guardian.id}`} text={guardian.name} className="warden__name" />
          <p className="warden__title">{guardian.title}</p>
          <p className="warden__summary">{guardian.summary}</p>
          <ol className="ledger warden__abilities" aria-label={`${guardian.name}'s abilities`}>
            {guardian.abilities.map((ability, abilityIndex) => (
              <li key={ability.name} className="ledger__row">
                <span className="ledger__num">{String(abilityIndex + 1).padStart(2, '0')}</span>
                <strong>{ability.name}</strong>
                <span>{ability.detail}</span>
              </li>
            ))}
          </ol>
          <Button variant="ghost" icon={<ScrollText size={16} />} onClick={onOpen} ariaLabel={`Read the full lore of ${guardian.name}`}>
            Read the full lore
          </Button>
        </div>

        {recede ? <motion.span className="warden__dim" style={{ opacity: dim }} aria-hidden="true" /> : null}
      </motion.article>
    </li>
  );
}
