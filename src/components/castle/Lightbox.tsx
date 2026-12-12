import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Modal } from '../ui/Modal';
import { SmartImage } from '../ui/SmartImage';
import { swipeToStep } from '../../hooks/useCarousel';
import { springs } from '../../motion/tokens';
import type { GalleryItem } from '../../types/content';
import './lightbox.css';

interface LightboxProps {
  items: GalleryItem[];
  index: number | null;
  direction: number;
  onClose: () => void;
  onStep: (delta: number) => void;
  onSelect: (index: number) => void;
}

export function Lightbox({ items, index, direction, onClose, onStep, onSelect }: LightboxProps) {
  const open = index !== null;
  const item = open ? items[index] : null;

  // Arrow keys are handled by useCarousel in the owning section.
  const onDragEnd = swipeToStep(onStep);

  return (
    <Modal open={open} onClose={onClose} labelledBy="lightbox-title" variant="lightbox">
      {item ? (
        <div className="lightbox">
          <div className="lightbox__stage">
            <button type="button" className="icon-btn lightbox__arrow lightbox__arrow--prev" onClick={() => onStep(-1)} aria-label="Previous image">
              <ChevronLeft size={22} aria-hidden="true" />
            </button>

            <AnimatePresence mode="popLayout" initial={false} custom={direction}>
              <motion.figure
                key={item.id}
                className="lightbox__figure"
                custom={direction}
                initial={{ opacity: 0, x: direction * 80, scale: 0.98 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: direction * -80, scale: 0.98 }}
                transition={springs.snappy}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.3}
                onDragEnd={onDragEnd}
              >
                <SmartImage asset={item.image} className="lightbox__img" priority />
                <figcaption className="lightbox__caption">
                  <h3 id="lightbox-title" className="display">
                    {item.title}
                  </h3>
                  <p>{item.caption}</p>
                </figcaption>
              </motion.figure>
            </AnimatePresence>

            <button type="button" className="icon-btn lightbox__arrow lightbox__arrow--next" onClick={() => onStep(1)} aria-label="Next image">
              <ChevronRight size={22} aria-hidden="true" />
            </button>
          </div>

          <ol className="lightbox__thumbs" aria-label="Gallery images">
            {items.map((thumb, thumbIndex) => (
              <li key={thumb.id}>
                <button
                  type="button"
                  className={`lightbox__thumb ${thumbIndex === index ? 'is-active' : ''}`}
                  onClick={() => onSelect(thumbIndex)}
                  aria-label={`Show ${thumb.title}`}
                  aria-current={thumbIndex === index ? 'true' : undefined}
                >
                  <SmartImage asset={thumb.image} alt="" />
                </button>
              </li>
            ))}
          </ol>
          <p className="lightbox__count counter" aria-live="polite">
            {(index ?? 0) + 1} of {items.length}
          </p>
        </div>
      ) : null}
    </Modal>
  );
}
