import { useLayoutEffect, useRef } from 'react';
import { motion, useMotionValue, useTransform, type MotionValue } from 'motion/react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { ChapterMark } from '../components/ui/ChapterMark';
import { Plate, type PlateGrade, type PlateShape } from '../components/ui/Plate';
import { Button } from '../components/ui/Button';
import { useStickyStage } from '../motion/useStickyStage';
import { islandCards } from '../data/content';
import type { IslandCard, LocationId } from '../types/content';
import './island.css';

interface IslandSectionProps {
  onDiscover: (id: LocationId) => void;
}

/** Each shore gets its own mask, so the strip reads as a sequence of distinct plates. */
const LOOKS: { shape: PlateShape; grade: PlateGrade; frame: boolean }[] = [
  { shape: 'arch', grade: 'none', frame: true },
  { shape: 'wave', grade: 'none', frame: false },
  { shape: 'rect', grade: 'navy', frame: true },
  { shape: 'porthole', grade: 'none', frame: true },
  { shape: 'tall', grade: 'none', frame: false },
  { shape: 'rect', grade: 'none', frame: false },
];

/**
 * II · The Isle. Desktop: a horizontal filmstrip driven by vertical scroll inside a sticky stage
 * (the section's height equals the strip's travel, so scrolling stays native).
 * Mobile and reduced motion: a native scroll-snap strip.
 */
export function IslandSection({ onDiscover }: IslandSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const { enabled, progress } = useStickyStage(sectionRef);
  const travel = useMotionValue(0);
  const height = useMotionValue('auto');
  const x = useTransform(() => -progress.get() * travel.get());

  // Measure the strip once per resize (no reads during the animation).
  useLayoutEffect(() => {
    const track = trackRef.current;
    if (!enabled || !track) {
      travel.set(0);
      height.set('auto');
      return;
    }
    const measure = () => {
      const distance = Math.max(0, track.scrollWidth - window.innerWidth);
      travel.set(distance);
      height.set(`calc(100svh + ${distance}px)`);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(track);
    window.addEventListener('resize', measure);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [enabled, travel, height]);

  const heading = (
    <ChapterMark
      chapter="island"
      id="island-title"
      title={'Six shores of\none *island*'}
      lead="Sail the coast of FANTA.SEA, from the castle cliffs to the crystal sand. Every shore keeps its own legend; open any of them on the royal chart."
    />
  );

  if (!enabled) {
    return (
      <section id="island" ref={sectionRef} className="isle isle--static section" aria-labelledby="island-title">
        <div className="container">{heading}</div>
        <div className="isle__strip" role="region" aria-label="Shores of the island" tabIndex={0}>
          {islandCards.map((card, index) => (
            <IslePlate key={card.id} card={card} index={index} onDiscover={onDiscover} />
          ))}
        </div>
      </section>
    );
  }

  return (
    <motion.section id="island" ref={sectionRef} className="isle isle--stage" style={{ height }} aria-labelledby="island-title">
      <div className="isle__sticky">
        <motion.div ref={trackRef} className="isle__track" style={{ x }}>
          <div className="isle__intro">
            {heading}
            <p className="isle__hint" aria-hidden="true">
              Scroll to sail the coast <ArrowRight size={14} />
            </p>
          </div>
          {islandCards.map((card, index) => (
            <IslePlate key={card.id} card={card} index={index} onDiscover={onDiscover} progress={progress} />
          ))}
          <p className="isle__outro display" aria-hidden="true">
            …and the sea,
            <em>everywhere.</em>
          </p>
        </motion.div>
        <div className="isle__meter" aria-hidden="true">
          <span>Coast</span>
          <span className="isle__meter-track">
            <motion.span className="isle__meter-fill" style={{ scaleX: progress }} />
          </span>
          <span>{String(islandCards.length).padStart(2, '0')} shores</span>
        </div>
      </div>
    </motion.section>
  );
}

interface IslePlateProps {
  card: IslandCard;
  index: number;
  onDiscover: (id: LocationId) => void;
  progress?: MotionValue<number>;
}

function IslePlate({ card, index, onDiscover, progress }: IslePlateProps) {
  const look = LOOKS[index % LOOKS.length];
  const fallback = useMotionValue(0);
  // Inside the stage, each image drifts against the strip for depth.
  const innerX = useTransform(progress ?? fallback, [0, 1], ['7%', '-7%']);

  return (
    <article className={`isle-plate isle-plate--${index}`} aria-labelledby={`isle-${card.id}`}>
      <span className="isle-plate__num numeral-outline" aria-hidden="true">
        {String(index + 1).padStart(2, '0')}
      </span>
      <Plate
        asset={card.image}
        shape={look.shape}
        grade={look.grade}
        frame={look.frame}
        innerX={progress ? innerX : undefined}
        className="isle-plate__media"
        sizes="(min-width: 1000px) 34vw, 80vw"
      />
      <div className="isle-plate__text">
        <h3 id={`isle-${card.id}`} className="display isle-plate__title">
          {card.title}
        </h3>
        <p className="isle-plate__blurb">{card.blurb}</p>
        <Button
          variant="link"
          icon={<ArrowUpRight size={15} />}
          onClick={() => onDiscover(card.discover)}
          ariaLabel={`Discover ${card.title} on the royal chart`}
        >
          Open on the chart
        </Button>
      </div>
    </article>
  );
}
