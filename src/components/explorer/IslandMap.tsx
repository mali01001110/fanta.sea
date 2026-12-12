import { motion, useReducedMotion } from 'motion/react';
import { springs } from '../../motion/tokens';
import type { KingdomLocation, LocationId } from '../../types/content';
import './explorer.css';

interface IslandMapProps {
  locations: KingdomLocation[];
  selected: LocationId;
  onSelect: (id: LocationId) => void;
}

const COAST =
  'M70,150 C60,95 120,55 180,62 C230,40 300,58 330,100 C360,140 350,200 300,228 C255,255 190,250 150,238 C105,228 78,200 70,150 Z';
const LAND =
  'M88,148 C82,104 128,72 182,78 C228,60 290,76 314,108 C338,142 330,192 290,212 C250,234 196,230 158,222 C118,212 94,188 88,148 Z';

/** A navigator's chart of the island: gold hairline coasts, a graticule, a cartouche and numbered pins. */
export function IslandMap({ locations, selected, onSelect }: IslandMapProps) {
  const reduce = useReducedMotion();

  return (
    <div className="chart" role="group" aria-label="Royal chart of FANTA.SEA">
      <svg className="chart__art" viewBox="0 0 400 300" aria-hidden="true">
        <defs>
          <radialGradient id="chart-sea" cx="50%" cy="48%" r="65%">
            <stop offset="0%" stopColor="#0878D1" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#061B49" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="chart-land" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0A2A66" />
            <stop offset="100%" stopColor="#061B49" />
          </linearGradient>
        </defs>
        <rect width="400" height="300" fill="url(#chart-sea)" />

        {/* Graticule */}
        <g stroke="#F3CF83" strokeOpacity="0.1" strokeWidth="0.5">
          {[50, 100, 150, 200, 250].map((y) => (
            <line key={`h${y}`} x1="0" y1={y} x2="400" y2={y} />
          ))}
          {[50, 100, 150, 200, 250, 300, 350].map((x) => (
            <line key={`v${x}`} x1={x} y1="0" x2={x} y2="300" />
          ))}
        </g>

        {/* Depth contours around the coast */}
        {[0, 1, 2].map((ring) => (
          <path
            key={ring}
            d={COAST}
            fill="none"
            stroke="#20E5D0"
            strokeOpacity={0.28 - ring * 0.08}
            strokeWidth="0.6"
            strokeDasharray={ring === 0 ? undefined : '2 4'}
            transform={`translate(200 150) scale(${1.07 + ring * 0.08}) translate(-200 -150)`}
          />
        ))}

        <path d={COAST} fill="url(#chart-land)" stroke="#F3CF83" strokeOpacity="0.85" strokeWidth="0.9" />
        <path d={LAND} fill="none" stroke="#F3CF83" strokeOpacity="0.3" strokeWidth="0.5" strokeDasharray="1 3" />

        {/* Trade routes */}
        <path d="M150,120 C175,100 215,98 240,112" stroke="#F3CF83" strokeOpacity="0.5" strokeDasharray="3 5" fill="none" strokeWidth="0.7" />
        <path d="M120,190 C150,175 175,170 205,182 S 260,200 300,215" stroke="#F3CF83" strokeOpacity="0.5" strokeDasharray="3 5" fill="none" strokeWidth="0.7" />

        {/* Cartouche */}
        <g transform="translate(16 16)">
          <rect width="108" height="34" fill="#030F2C" fillOpacity="0.7" stroke="#F3CF83" strokeOpacity="0.6" strokeWidth="0.6" />
          <rect x="3" y="3" width="102" height="28" fill="none" stroke="#F3CF83" strokeOpacity="0.3" strokeWidth="0.4" />
          <text x="54" y="16" textAnchor="middle" fill="#F2FAFF" fontFamily="Cinzel, serif" fontSize="8" letterSpacing="2.4">
            FANTA.SEA
          </text>
          <text x="54" y="26" textAnchor="middle" fill="#F3CF83" fontFamily="'Cormorant Garamond', serif" fontStyle="italic" fontSize="7">
            Carta Regia
          </text>
        </g>
        <text x="384" y="288" textAnchor="end" fill="#F2FAFF" fillOpacity="0.5" fontFamily="Cinzel, serif" fontSize="6.5" letterSpacing="2">
          OCEAN OF LIGHT
        </text>

        {/* Compass rose */}
        <g transform="translate(356 52)">
          <circle r="22" fill="none" stroke="#F3CF83" strokeOpacity="0.35" strokeWidth="0.5" />
          <circle r="15" fill="none" stroke="#F3CF83" strokeOpacity="0.6" strokeWidth="0.5" />
          <path d="M0,-26 L3.5,0 L0,26 L-3.5,0 Z" fill="#F3CF83" fillOpacity="0.75" />
          <path d="M-26,0 L0,3.5 L26,0 L0,-3.5 Z" fill="#F3CF83" fillOpacity="0.35" />
          <text y="-30" textAnchor="middle" fill="#F3CF83" fontFamily="Cinzel, serif" fontSize="7">
            N
          </text>
        </g>
      </svg>

      {locations.map((location, index) => {
        const isSelected = location.id === selected;
        return (
          <button
            key={location.id}
            type="button"
            className={`chart__pin ${isSelected ? 'is-selected' : ''}`}
            style={{ left: `${location.map.x}%`, top: `${location.map.y}%` }}
            onClick={() => onSelect(location.id)}
            aria-pressed={isSelected}
            aria-label={`${location.name}: ${location.epithet}`}
            data-cursor="Chart"
          >
            {isSelected ? (
              <motion.span layoutId="chart-ring" className="chart__ring" transition={springs.snappy}>
                {!reduce ? (
                  <motion.span
                    className="chart__pulse"
                    animate={{ scale: [1, 2.1], opacity: [0.7, 0] }}
                    transition={{ duration: 2, repeat: Infinity, ease: 'easeOut' }}
                  />
                ) : null}
              </motion.span>
            ) : null}
            <span className="chart__dot">{index + 1}</span>
            <span className="chart__label">{location.name}</span>
          </button>
        );
      })}
    </div>
  );
}
