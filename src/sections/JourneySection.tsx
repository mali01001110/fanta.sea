import { useRef } from 'react';
import { motion, useInView, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { Anchor, ArrowUp } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { MagicParticles } from '../components/animations/Atmosphere';
import { Footer } from '../components/navigation/Footer';
import { RevealText } from '../motion/RevealText';
import { duration, ease } from '../motion/tokens';
import { assets } from '../data/assets';
import { TAGLINE, chapterOf } from '../data/content';
import { scrollToSection } from '../hooks/scrollToSection';
import './journey.css';

/**
 * VIII · The Crossing. The ocean painting is seen through the letters of a giant "Enter",
 * which settles from oversized as you arrive. Then the final call to action and the footer.
 */
export function JourneySection() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion() ?? false;
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'center center'] });
  const wordScale = useTransform(scrollYProgress, [0, 1], reduce ? [1, 1] : [1.35, 1]);
  const wordY = useTransform(scrollYProgress, [0, 1], reduce ? ['0%', '0%'] : ['18%', '0%']);
  const { numeral, title } = chapterOf('journey');
  // CSS backgrounds aren't lazy-loaded by the browser: attach the ocean only as the chapter approaches.
  const near = useInView(ref, { once: true, margin: '0px 0px 800px 0px' });

  return (
    <>
      <section id="journey" ref={ref} className="crossing" aria-labelledby="journey-title">
        <MagicParticles count={reduce ? 0 : 10} seed={21} />
        <div className="crossing__inner container">
          <p className="crossing__mark">
            <span>{numeral}</span>
            {title}
          </p>

          <motion.p
            className={`crossing__word ${near ? 'has-art' : ''}`}
            style={{ scale: wordScale, y: wordY, backgroundImage: near ? `url(${assets.oceanLandscape.src})` : undefined }}
            aria-hidden="true"
          >
            Enter
          </motion.p>

          <div className="crossing__copy">
            <RevealText as="h2" id="journey-title" text={'Your journey into the unknown\nbegins *here.*'} className="crossing__title" />
            <motion.p
              className="crossing__lead"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, amount: 0.8 }}
              transition={{ duration: duration.crawl, ease: ease.out, delay: 0.4 }}
            >
              “{TAGLINE}”
            </motion.p>
            <div className="crossing__actions">
              <Button icon={<Anchor size={16} />} onClick={() => scrollToSection('island')} cursor="Sail">
                Enter the kingdom
              </Button>
              <Button variant="link" icon={<ArrowUp size={15} />} onClick={() => scrollToSection('hero')}>
                Return to the overture
              </Button>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}
