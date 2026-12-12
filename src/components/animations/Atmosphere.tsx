import { useMemo } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import './atmosphere.css';

/* Seeded PRNG so particle layouts are stable between renders. */
function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const PARTICLE_COLORS = ['#16D9EE', '#F2FAFF', '#7654D6', '#20E5D0'];

/** A small number of drifting magical motes (cyan, white, purple). */
export function MagicParticles({ count, seed = 7 }: { count: number; seed?: number }) {
  const reduce = useReducedMotion();
  const particles = useMemo(() => {
    const rand = mulberry32(seed);
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      left: rand() * 100,
      top: 35 + rand() * 60,
      size: 2 + rand() * 4,
      delay: rand() * 8,
      duration: 9 + rand() * 9,
      drift: (rand() - 0.5) * 60,
      color: PARTICLE_COLORS[i % PARTICLE_COLORS.length],
    }));
  }, [count, seed]);

  if (reduce || count === 0) return null;

  return (
    <div className="particles" aria-hidden="true">
      {particles.map((p) => (
        <motion.span
          key={p.id}
          className="particles__mote"
          style={{ left: `${p.left}%`, top: `${p.top}%`, width: p.size, height: p.size, background: p.color, color: p.color }}
          initial={{ opacity: 0, y: 0, x: 0 }}
          animate={{ opacity: [0, 0.9, 0], y: -160, x: p.drift }}
          transition={{ duration: p.duration, delay: p.delay, repeat: Infinity, ease: 'easeOut' }}
        />
      ))}
    </div>
  );
}

/** Soft drifting mist banks layered over the painted sky (no sun-like discs, so there are still exactly two suns). */
export function MistLayers() {
  return (
    <div className="mist" aria-hidden="true">
      <span className="mist__bank mist__bank--1" />
      <span className="mist__bank mist__bank--2" />
      <span className="mist__bank mist__bank--3" />
    </div>
  );
}
