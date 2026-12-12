import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Sun, Sunrise, Sunset, type LucideIcon } from 'lucide-react';
import { SmartImage } from '../components/ui/SmartImage';
import { RevealText } from '../motion/RevealText';
import { useParallax } from '../motion/useParallax';
import { duration, ease } from '../motion/tokens';
import { useRovingTabs } from '../hooks/useRovingTabs';
import { chapterOf, lightingModes } from '../data/content';
import type { LightingModeId } from '../types/content';
import './suns.css';

const ICONS: Record<LightingModeId, LucideIcon> = {
  morning: Sunrise,
  radiance: Sun,
  evening: Sunset,
};
const HOURS: Record<LightingModeId, string> = {
  morning: 'Twin dawn',
  radiance: 'High noon',
  evening: 'Twin dusk',
};
const MODE_IDS = lightingModes.map((mode) => mode.id);

/**
 * VII · The Hour of Two Suns. The sky fills the screen; each light mode is its own pre-graded
 * layer and the layers crossfade by opacity only (no animated filters). Both suns always remain.
 */
export function TwinSunsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [modeId, setModeId] = useState<LightingModeId>('morning');
  const radioProps = useRovingTabs(MODE_IDS, modeId, setModeId, 'both');
  const skyY = useParallax(sectionRef, ['-5%', '5%']);
  const mode = lightingModes.find((item) => item.id === modeId) ?? lightingModes[0];
  const { numeral, title } = chapterOf('suns');
  const fade = { duration: duration.cinematic, ease: ease.out };

  return (
    <section id="suns" ref={sectionRef} className="hour" aria-labelledby="suns-title">
      <div className="hour__stage">
        <motion.div className="hour__sky" style={{ y: skyY }}>
          <div className="hour__cover">
            {lightingModes.map((item) => (
              <motion.div
                key={item.id}
                className="hour__layer"
                initial={false}
                animate={{ opacity: item.id === modeId ? 1 : 0 }}
                transition={fade}
                aria-hidden={item.id !== modeId}
              >
                <SmartImage
                  asset="twinSunsSky"
                  className="hour__img"
                  sizes="100vw"
                  style={{ filter: item.filter }}
                  alt={item.id === modeId ? undefined : ''}
                />
                <span className="hour__tint" style={{ background: item.overlay }} />
              </motion.div>
            ))}
            {/* Halos sit over the two painted suns (calibrated in suns.css). */}
            <motion.span className="hour__halo hour__halo--primary" animate={{ opacity: mode.halo }} transition={fade} aria-hidden="true" />
            <motion.span className="hour__halo hour__halo--secondary" animate={{ opacity: mode.halo * 0.9 }} transition={fade} aria-hidden="true" />
          </div>
        </motion.div>
        <div className="hour__scrim" aria-hidden="true" />

        <div className="hour__content container">
          <p className="hour__mark">
            <span>{numeral}</span>
            {title}
          </p>
          <RevealText as="h2" id="suns-title" text={'Two suns.\nOne *kingdom.*'} className="hour__title" />
          <p className="hour__lead">
            A great golden sun and its smaller twin have watched over FANTA.SEA since the island rose. Shift the hour; both suns
            always remain.
          </p>
        </div>

        <p className="hour__legend" aria-hidden="true">
          <span>
            <i className="hour__dot hour__dot--lg" /> Primary sun
          </span>
          <span>
            <i className="hour__dot hour__dot--sm" /> Secondary sun
          </span>
        </p>
      </div>

      <div className="hour__dial container">
        <div className="hour__options" role="radiogroup" aria-label="Hour of the kingdom">
          <span className="hour__track" aria-hidden="true" />
          {lightingModes.map((item, index) => {
            const Icon = ICONS[item.id];
            const checked = item.id === modeId;
            return (
              <button
                key={item.id}
                type="button"
                role="radio"
                aria-checked={checked}
                className={`hour__option ${checked ? 'is-active' : ''}`}
                {...radioProps(item.id, index)}
              >
                <span className="hour__stop" aria-hidden="true">
                  {checked ? <motion.span layoutId="hour-marker" className="hour__marker" transition={{ duration: duration.slow, ease: ease.tide }} /> : null}
                </span>
                <span className="hour__option-hour">{HOURS[item.id]}</span>
                <span className="hour__option-label">
                  <Icon size={15} aria-hidden="true" />
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
        {/* A stable live region: its text changes, the node does not remount. */}
        <p className="hour__description" aria-live="polite">
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={mode.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: duration.normal, ease: ease.out }}
            >
              {mode.description}
            </motion.span>
          </AnimatePresence>
        </p>
      </div>
    </section>
  );
}
