import { useRef } from 'react';
import { motion, useTransform } from 'motion/react';
import { Maximize2 } from 'lucide-react';
import { ChapterMark } from '../components/ui/ChapterMark';
import { Plate } from '../components/ui/Plate';
import { SmartImage } from '../components/ui/SmartImage';
import { Lightbox } from '../components/castle/Lightbox';
import { ClipReveal } from '../motion/ClipReveal';
import { RevealText } from '../motion/RevealText';
import { useParallax } from '../motion/useParallax';
import { useStickyStage } from '../motion/useStickyStage';
import { useCarousel } from '../hooks/useCarousel';
import { castleGallery } from '../data/content';
import type { GalleryItem } from '../types/content';
import './castle.css';

/** Collage depth: each tile travels at its own rate (px over the section). */
const DEPTHS = [-40, 60, -20, 90, 30];

/**
 * V · The Citadel. Desktop: the panorama opens from a narrow arch window to full bleed while
 * the split headline parts around it. Then an asymmetric, overlapping collage of the castle's
 * halls opens the lightbox.
 */
export function CastleSection() {
  const stageRef = useRef<HTMLDivElement>(null);
  const { enabled, progress } = useStickyStage(stageRef);
  const carousel = useCarousel(castleGallery.length);

  const clip = useTransform(
    progress,
    [0.05, 0.62],
    ['inset(16% 35% 16% 35% round 16vw 16vw 0.3vw 0.3vw)', 'inset(0% 0% 0% 0% round 0vw 0vw 0vw 0vw)'],
  );
  const imageScale = useTransform(progress, [0.05, 0.75], [1.35, 1]);
  const leftX = useTransform(progress, [0.05, 0.55], ['0vw', '-28vw']);
  const rightX = useTransform(progress, [0.05, 0.55], ['0vw', '28vw']);
  const splitOpacity = useTransform(progress, [0.35, 0.6], [1, 0]);
  const captionOpacity = useTransform(progress, [0.62, 0.8], [0, 1]);

  return (
    <section id="castle" className="citadel" aria-labelledby="castle-title">
      {enabled ? (
        <div ref={stageRef} className="citadel__stage">
          <div className="citadel__sticky">
            <motion.div className="citadel__window" style={{ clipPath: clip }}>
              <motion.div className="citadel__pano" style={{ scale: imageScale }}>
                <SmartImage asset="castlePanorama" className="citadel__img" sizes="100vw" />
              </motion.div>
              <span className="citadel__veil" aria-hidden="true" />
            </motion.div>

            <h2 id="castle-title" className="citadel__split">
              <span className="visually-hidden">The Royal Citadel</span>
              <motion.span className="citadel__half citadel__half--left" style={{ x: leftX, opacity: splitOpacity }} aria-hidden="true">
                The Royal
              </motion.span>
              <motion.span className="citadel__half citadel__half--right" style={{ x: rightX, opacity: splitOpacity }} aria-hidden="true">
                <em>Citadel</em>
              </motion.span>
            </h2>
            <motion.p className="citadel__numeral" style={{ opacity: splitOpacity }} aria-hidden="true">
              <span>V</span> The Citadel
            </motion.p>

            <motion.div className="citadel__caption" style={{ opacity: captionOpacity }}>
              <p>
                Raised from coral-stone in a single night of song. Seven blue spires gather the light of both suns and
                return it to the sea at dusk.
              </p>
            </motion.div>
          </div>
        </div>
      ) : (
        <div ref={stageRef} className="citadel__static container">
          <ChapterMark chapter="castle" id="castle-title" title={'The Royal\n*Citadel*'} />
          <ClipReveal direction="arch" className="citadel__static-plate">
            <SmartImage asset="castlePanorama" className="citadel__img" sizes="100vw" />
          </ClipReveal>
          <p className="citadel__static-caption">
            Raised from coral-stone in a single night of song. Seven blue spires gather the light of both suns and return it to
            the sea at dusk.
          </p>
        </div>
      )}

      <div className="container citadel__halls">
        <div className="citadel__halls-head">
          <RevealText as="p" text={'Inside the *walls*'} className="display citadel__halls-title" />
          <p className="citadel__halls-lead">Five rooms of the palace. Open any plate to walk its halls in full.</p>
        </div>
        <ul className="collage">
          {castleGallery.map((item, index) => (
            <CollageTile key={item.id} item={item} index={index} onOpen={() => carousel.open(index)} />
          ))}
        </ul>
      </div>

      <Lightbox
        items={castleGallery}
        index={carousel.index}
        direction={carousel.direction}
        onClose={carousel.close}
        onStep={carousel.step}
        onSelect={carousel.select}
      />
    </section>
  );
}

const SHAPES = ['rect', 'arch', 'tall', 'porthole', 'rect'] as const;

function CollageTile({ item, index, onOpen }: { item: GalleryItem; index: number; onOpen: () => void }) {
  const ref = useRef<HTMLLIElement>(null);
  const y = useParallax(ref, [DEPTHS[index] ?? 0, -(DEPTHS[index] ?? 0)]);

  return (
    <motion.li ref={ref} className={`collage__tile collage__tile--${index}`} style={{ y }}>
      <button type="button" className="collage__button" onClick={onOpen} data-cursor="Open" aria-label={`Open ${item.title} in the gallery`}>
        <Plate asset={item.image} shape={SHAPES[index] ?? 'rect'} reveal="up" revealDelay={index * 0.08} className="collage__plate" sizes="(min-width: 1000px) 40vw, 50vw" />
        <span className="collage__meta">
          <span className="collage__num">{String(index + 1).padStart(2, '0')}</span>
          <span className="collage__title">{item.title}</span>
          <Maximize2 size={14} aria-hidden="true" />
        </span>
      </button>
    </motion.li>
  );
}
