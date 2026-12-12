import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { ChapterMark } from '../components/ui/ChapterMark';
import { SmartImage } from '../components/ui/SmartImage';
import { IslandMap } from '../components/explorer/IslandMap';
import { duration, ease, stagger } from '../motion/tokens';
import { wrapIndex } from '../hooks/useCarousel';
import { locations } from '../data/content';
import type { LocationId } from '../types/content';
import './explore.css';

interface ExploreSectionProps {
  selected: LocationId;
  onSelect: (id: LocationId) => void;
}

/** Image wipes in from the side we're travelling toward. */
const wipe = {
  enter: (direction: number) => ({ clipPath: direction > 0 ? 'inset(0% 0% 0% 100%)' : 'inset(0% 100% 0% 0%)' }),
  center: { clipPath: 'inset(0% 0% 0% 0%)' },
  exit: (direction: number) => ({ clipPath: direction > 0 ? 'inset(0% 100% 0% 0%)' : 'inset(0% 0% 0% 100%)' }),
};

/**
 * VI · The Royal Chart. A navigator's chart with numbered pins beside a ledger entry for the
 * selected place. The selection is shared with Chapter II's "Open on the chart" links.
 */
export function ExploreSection({ selected, onSelect }: ExploreSectionProps) {
  const [direction, setDirection] = useState(1);
  const index = Math.max(0, locations.findIndex((location) => location.id === selected));
  const location = locations[index];

  const choose = (id: LocationId) => {
    const next = locations.findIndex((item) => item.id === id);
    setDirection(next >= index ? 1 : -1);
    onSelect(id);
  };
  const step = (delta: number) => {
    setDirection(delta);
    onSelect(locations[wrapIndex(index + delta, locations.length)].id);
  };

  return (
    <section id="explore" className="section royal-chart" aria-labelledby="explore-title">
      <div className="container">
        <ChapterMark
          chapter="explore"
          id="explore-title"
          title={'Every legend\nhas a *place*'}
          lead="Choose a pin on the royal chart. Each place keeps its own legend."
        />

        <div className="royal-chart__layout">
          <div className="royal-chart__map">
            <IslandMap locations={locations} selected={location.id} onSelect={choose} />
            {/* Mobile-only chips: the map pins are the desktop control, so the choice isn't tabbed twice. */}
            <ul className="royal-chart__chips" aria-label="Destinations">
              {locations.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    className={`royal-chart__chip ${item.id === location.id ? 'is-active' : ''}`}
                    aria-pressed={item.id === location.id}
                    onClick={() => choose(item.id)}
                  >
                    {item.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="royal-chart__entry">
            <p className="visually-hidden" aria-live="polite">
              Now viewing {location.name}
            </p>
            <AnimatePresence mode="wait" initial={false} custom={direction}>
              <motion.article
                key={location.id}
                className="ledger-entry"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: duration.normal }}
              >
                <motion.div
                  className="ledger-entry__media"
                  custom={direction}
                  variants={wipe}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: duration.slow + 0.2, ease: ease.tide }}
                >
                  <motion.div
                    className="ledger-entry__zoom"
                    initial={{ scale: 1.14 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: duration.epic, ease: ease.out }}
                  >
                    <SmartImage asset={location.image} className="ledger-entry__img" sizes="(min-width: 1000px) 38vw, 100vw" />
                  </motion.div>
                </motion.div>

                <div className="ledger-entry__text">
                  <p className="ledger-entry__epithet">
                    <span className="ledger-entry__num">{String(index + 1).padStart(2, '0')}</span>
                    {location.epithet}
                  </p>
                  <h3 className="display ledger-entry__name">{location.name}</h3>
                  <p className="ledger-entry__lore">{location.lore}</p>
                  <dl className="ledger-entry__facts">
                    {location.facts.map((fact, factIndex) => (
                      <motion.div
                        key={fact.label}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: duration.normal, ease: ease.out, delay: 0.25 + factIndex * stagger.items }}
                      >
                        <dt>{fact.label}</dt>
                        <dd>{fact.value}</dd>
                      </motion.div>
                    ))}
                  </dl>
                </div>
              </motion.article>
            </AnimatePresence>

            <div className="royal-chart__nav">
              <button type="button" className="icon-btn" onClick={() => step(-1)} aria-label="Previous destination">
                <ChevronLeft size={20} aria-hidden="true" />
              </button>
              <span className="counter">
                {String(index + 1).padStart(2, '0')} / {String(locations.length).padStart(2, '0')}
              </span>
              <button type="button" className="icon-btn" onClick={() => step(1)} aria-label="Next destination">
                <ChevronRight size={20} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
