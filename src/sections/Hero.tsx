import { useRef, useState } from 'react';
import { motion, useReducedMotion, useTransform } from 'motion/react';
import { ArrowDown, Compass, Sparkles } from 'lucide-react';
import { MagicParticles, MistLayers } from '../components/animations/Atmosphere';
import { SmartImage } from '../components/ui/SmartImage';
import { Button } from '../components/ui/Button';
import { RevealText } from '../motion/RevealText';
import { useStickyStage } from '../motion/useStickyStage';
import { duration, ease } from '../motion/tokens';
import { BRAND, TAGLINE } from '../data/content';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { scrollToSection } from '../hooks/scrollToSection';
import './hero.css';

/** Same media query as the portrait hero plate in assets.ts. */
const TALL_QUERY = '(max-aspect-ratio: 5/6)';

/**
 * I · Overture. The painted plate fills the viewport inside a tall sticky stage: as you scroll it
 * slowly zooms, the title lifts away, and the plate closes into an arch window that hands off to
 * Chapter II. Below 1000 px or with reduced motion it is a single, static full-height plate.
 */
export function Hero() {
  const stageRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion() ?? false;
  const stage = useStickyStage(stageRef);
  const progress = stage.progress;
  // Tall viewports get the stacked composition (portrait plate above the text), never the stage.
  const isTall = useMediaQuery(TALL_QUERY);
  const enabled = stage.enabled && !isTall;
  const isDesktop = useMediaQuery('(min-width: 1100px)') && !isTall;
  const [magic, setMagic] = useState(false);

  // Scroll choreography (only bound when the stage is enabled).
  const zoom = useTransform(progress, [0, 0.7], [1, 1.14]);
  const clip = useTransform(
    progress,
    [0.3, 0.88],
    // The window closes toward the right so the castle and both suns always stay in frame.
    ['inset(0% 0% 0% 0% round 0vw 0vw 0vw 0vw)', 'inset(5% 4% 7% 50% round 13vw 13vw 0.4vw 0.4vw)'],
  );
  const contentOpacity = useTransform(progress, [0.08, 0.34], [1, 0]);
  const contentY = useTransform(progress, [0, 0.4], [0, -120]);
  const handoffOpacity = useTransform(progress, [0.62, 0.86], [0, 1]);
  const handoffY = useTransform(progress, [0.62, 0.9], [40, 0]);

  const particleCount = reduce ? 0 : magic ? (isDesktop ? 26 : 12) : isDesktop ? 12 : 6;

  return (
    <section
      id="hero"
      ref={stageRef}
      className={`hero ${enabled ? 'hero--stage' : 'hero--static'}`}
      data-magic={magic ? 'on' : 'off'}
      aria-labelledby="hero-title"
    >
      <div className="hero__sticky">
        <motion.div className="hero__plate" style={enabled ? { clipPath: clip } : undefined}>
          <motion.div
            className="hero__cover"
            initial={reduce ? false : { scale: 1.16 }}
            animate={{ scale: 1 }}
            transition={{ duration: duration.epic + 0.6, ease: ease.out }}
          >
            <motion.div className="hero__zoom" style={enabled ? { scale: zoom } : undefined}>
              <SmartImage asset="heroPanorama" className="hero__img" priority sizes="100vw" />
              {/* Halos sit exactly over the two painted suns (calibrated per plate in hero.css). */}
              <span className="hero__halo hero__halo--primary" aria-hidden="true" />
              <span className="hero__halo hero__halo--secondary" aria-hidden="true" />
              <span className="hero__glint" aria-hidden="true" />
            </motion.div>
          </motion.div>
          <MistLayers />
          <div className="hero__scrim" aria-hidden="true" />
          <MagicParticles count={particleCount} />
        </motion.div>

        {/* Intro curtain: two navy leaves part once on load. Never blocks input. */}
        {!reduce ? (
          <div className="hero__curtain" aria-hidden="true">
            <motion.span
              className="hero__leaf hero__leaf--top"
              initial={{ scaleY: 1 }}
              animate={{ scaleY: 0 }}
              transition={{ duration: duration.cinematic, ease: ease.tide, delay: 0.15 }}
            />
            <motion.span
              className="hero__leaf hero__leaf--bottom"
              initial={{ scaleY: 1 }}
              animate={{ scaleY: 0 }}
              transition={{ duration: duration.cinematic, ease: ease.tide, delay: 0.15 }}
            />
          </div>
        ) : null}

        <motion.div
          className="hero__content container"
          style={enabled ? { opacity: contentOpacity, y: contentY } : undefined}
        >
          <motion.p
            className="hero__brand"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: duration.crawl, delay: 0.9 }}
          >
            <span className="hero__brand-mark">{BRAND}</span>
            <span className="hero__brand-rule" aria-hidden="true" />
            <span>I · Overture</span>
          </motion.p>

          <RevealText
            as="h1"
            id="hero-title"
            trigger="mount"
            delay={0.95}
            className="hero__title"
            lineClassNames={['hero__title-small', 'hero__title-mega']}
            text={'Kingdom of the\n*Twin* Suns'}
          />

          <motion.div
            className="hero__foot"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: duration.crawl, ease: ease.out, delay: 1.6 }}
          >
            <p className="hero__tagline">{TAGLINE}</p>
            <div className="hero__actions">
              <Button icon={<Compass size={16} />} onClick={() => scrollToSection('explore')} cursor="Chart">
                Explore the kingdom
              </Button>
              <Button variant="ghost" onClick={() => scrollToSection('princess')}>
                Meet the princess
              </Button>
            </div>
            <button
              type="button"
              className={`hero__magic ${magic ? 'is-on' : ''}`}
              aria-pressed={magic}
              onClick={() => setMagic((value) => !value)}
            >
              <Sparkles size={15} aria-hidden="true" />
              <span>{magic ? 'Magic awakened' : 'Awaken the magic'}</span>
            </button>
          </motion.div>
        </motion.div>

        {isDesktop ? (
          <motion.button
            type="button"
            className="hero__inset"
            onClick={() => scrollToSection('princess')}
            data-cursor="Meet"
            aria-label="Meet Princess Amara Seyi and Sabu, chapter three"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: duration.cinematic, ease: ease.out, delay: 1.8 }}
            style={enabled ? { opacity: contentOpacity } : undefined}
          >
            <span className="hero__inset-arch">
              <SmartImage asset="princessFullBody" className="hero__inset-img" alt="" sizes="160px" />
            </span>
            <span className="hero__inset-caption">
              <em>Her Majesty</em>
              Amara Seyi &amp; Sabu
              <small>Chapter III</small>
            </span>
          </motion.button>
        ) : null}

        <motion.button
          type="button"
          className="hero__cue"
          onClick={() => scrollToSection('island')}
          aria-label="Scroll to chapter two, The Isle"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: duration.crawl, delay: 2.2 }}
          style={enabled ? { opacity: contentOpacity } : undefined}
        >
          <span>Scroll</span>
          <ArrowDown size={14} aria-hidden="true" />
        </motion.button>

        {enabled ? (
          <motion.div className="hero__handoff" style={{ opacity: handoffOpacity, y: handoffY }} aria-hidden="true">
            <p className="hero__handoff-mark">
              <span>II</span> The Isle
            </p>
            <p className="hero__handoff-title">
              Beyond the arch,
              <em>the coast begins.</em>
            </p>
          </motion.div>
        ) : null}
      </div>
    </section>
  );
}
