import { useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ChapterMark } from '../components/ui/ChapterMark';
import { Plate } from '../components/ui/Plate';
import { useParallax } from '../motion/useParallax';
import { duration, ease, stagger } from '../motion/tokens';
import { useRovingTabs } from '../hooks/useRovingTabs';
import { princessTopics } from '../data/content';
import './princess.css';

const NUMERALS = ['I', 'II', 'III', 'IV', 'V', 'VI'];
const TOPIC_IDS = princessTopics.map((topic) => topic.id);

/**
 * III · The Sovereign. An editorial spread: the portrait opens like an arch, the full-length
 * painting overlaps it in a gold frame, a drawn leader line names Sabu, and the five topics
 * form a vertical numbered index (an ARIA tablist with arrows, Home and End).
 */
export function PrincessSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion() ?? false;
  const [activeId, setActiveId] = useState(TOPIC_IDS[0]);
  const tabProps = useRovingTabs(TOPIC_IDS, activeId, setActiveId, 'both');
  const nameX = useParallax(sectionRef, [80, -80]);
  const topic = princessTopics.find((item) => item.id === activeId) ?? princessTopics[0];

  return (
    <section id="princess" ref={sectionRef} className="section sovereign" aria-labelledby="princess-title">
      <div className="container sovereign__grid">
        <div className="sovereign__art">
          <div className="sovereign__portrait">
            <Plate
              asset="princessPortrait"
              shape="arch"
              reveal="arch"
              className="sovereign__portrait-plate"
              sizes="(min-width: 1000px) 46vw, 90vw"
            />
            {/* Editorial annotation: a leader line drawn to Sabu's head (calibrated to the portrait). */}
            <svg className="sovereign__annotation" viewBox="0 0 400 500" aria-hidden="true">
              <motion.path
                d="M184 286 L118 392 L22 392"
                fill="none"
                stroke="#F3CF83"
                strokeWidth="1.2"
                initial={reduce ? false : { pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ duration: duration.cinematic, ease: ease.tide, delay: 1.2 }}
              />
              <circle cx="184" cy="286" r="5" fill="#F3CF83" />
              <circle className="sovereign__annotation-pulse" cx="184" cy="286" r="5" fill="none" stroke="#F3CF83" />
            </svg>
            <motion.p
              className="sovereign__callout"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: duration.slow, delay: 2.2 }}
            >
              <em>Sabu</em>
              the golden python
            </motion.p>
          </div>

          <Plate
            asset="princessFullBody"
            shape="rect"
            frame
            depth={40}
            reveal="up"
            revealDelay={0.4}
            className="sovereign__full"
            sizes="(min-width: 1000px) 18vw, 40vw"
          />

          <motion.p className="sovereign__name" style={{ x: nameX }} aria-hidden="true">
            Amara
          </motion.p>
        </div>

        <div className="sovereign__text">
          <ChapterMark
            chapter="princess"
            id="princess-title"
            title={'A crown of tides,\na python of *gold*'}
            lead="Amara Seyi, twenty-first Siren of FANTA.SEA, rules barefoot from the shore, with Sabu the golden python resting on her shoulders."
          />

          <div className="sovereign__tabs">
            <div className="sovereign__tablist" role="tablist" aria-label="About the princess" aria-orientation="vertical">
              {princessTopics.map((item, index) => {
                const selected = item.id === activeId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    id={`princess-tab-${item.id}`}
                    aria-selected={selected}
                    aria-controls="princess-panel"
                    className={`sovereign__tab ${selected ? 'is-active' : ''}`}
                    {...tabProps(item.id, index)}
                  >
                    {selected ? <motion.span layoutId="sovereign-tab" className="sovereign__tab-line" transition={{ duration: duration.normal, ease: ease.out }} /> : null}
                    <span className="sovereign__tab-num">{NUMERALS[index]}</span>
                    <span className="sovereign__tab-label">{item.label}</span>
                  </button>
                );
              })}
            </div>

            <div
              id="princess-panel"
              role="tabpanel"
              aria-labelledby={`princess-tab-${topic.id}`}
              tabIndex={0}
              className="sovereign__panel"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={topic.id}
                  initial={{ opacity: 0, clipPath: 'inset(0% 0% 100% 0%)' }}
                  animate={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
                  exit={{ opacity: 0, transition: { duration: duration.fast } }}
                  transition={{ duration: duration.slow + 0.2, ease: ease.tide }}
                >
                  <h3 className="display sovereign__topic">{topic.title}</h3>
                  {topic.body.map((paragraph) => (
                    <p key={paragraph.slice(0, 24)} className="sovereign__body">
                      {paragraph}
                    </p>
                  ))}
                  <ul className="sovereign__highlights">
                    {topic.highlights.map((highlight, index) => (
                      <motion.li
                        key={highlight}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: duration.normal, ease: ease.out, delay: 0.35 + index * stagger.items }}
                      >
                        {highlight}
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
