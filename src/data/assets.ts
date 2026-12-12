import type { AssetKey, ImageAsset } from '../types/content';

/**
 * Every image the site renders goes through this registry.
 * Files live in /public/images. They are original artwork generated with Spline AI
 * (Hana asset board 9f1814e2-…). The hero plates were exported at source resolution
 * (1376×768 and 896×1200) and also upscaled 1.5× with Lanczos for large screens.
 */
export const assets: Record<AssetKey, ImageAsset> = {
  heroPanorama: {
    src: '/images/hero/hero-panorama.webp',
    srcSet: '/images/hero/hero-panorama-1376.webp 1376w, /images/hero/hero-panorama.webp 2064w',
    width: 2064,
    height: 1152,
    alt: 'A painted panorama of FANTA.SEA: a blue-and-white castle with cyan windows and gold spires crowns a jungle cliff where three waterfalls fall into a turquoise sea, two violet-blue sea serpents rise from the water, and two golden suns, one large and one small, shine in an azure sky.',
    focus: '72% 50%',
    sources: [
      {
        // Tall viewports (phones, portrait tablets) get the vertical composition.
        media: '(max-aspect-ratio: 5/6)',
        srcSet:
          '/images/hero/hero-panorama-portrait-896.webp 896w, /images/hero/hero-panorama-portrait-1080.webp 1080w, /images/hero/hero-panorama-portrait.webp 1344w',
        // Phones get at most the 1080w plate (about 2.8× density), which keeps the LCP image near 220 KB.
        sizes: '(max-width: 480px) 92vw, 100vw',
        width: 1344,
        height: 1800,
      },
    ],
  },
  twinSunsSky: {
    src: '/images/hero/twin-suns-sky.webp',
    width: 1755,
    height: 877,
    alt: 'A painted panorama of an azure sky over a calm sea, with one large golden sun and one smaller sun shining through towering white clouds.',
  },
  princessFullBody: {
    src: '/images/princess/princess-full-body.webp',
    width: 1024,
    height: 1536,
    alt: 'Full-length painting of the siren princess standing barefoot on a marble seaside terrace: dark skin, long black curls, a golden crown, a white-and-cyan gown, and a golden python resting across her shoulders.',
    focus: '50% 30%',
  },
  princessPortrait: {
    src: '/images/princess/princess-portrait.webp',
    width: 1024,
    height: 1280,
    alt: 'Portrait of the siren princess wearing a jeweled golden crown and turquoise earrings, a golden-brown python coiled around her shoulders with its head beside her collar.',
    focus: '50% 35%',
  },
  castlePanorama: {
    src: '/images/castle/castle-panorama.webp',
    width: 2048,
    height: 1024,
    alt: 'Panorama of the royal castle, white walls and blue spires with glowing cyan windows, perched on a jungle cliff where three waterfalls pour into a turquoise sea.',
  },
  throneHall: {
    src: '/images/castle/throne-hall.webp',
    width: 1200,
    height: 896,
    alt: 'The throne hall: white marble columns with gold capitals, sea-creature mosaics, glowing cyan pools in the floor and an empty golden seashell throne, with arched windows open onto a sunlit turquoise sea.',
  },
  royalEntrance: {
    src: '/images/castle/royal-entrance.webp',
    width: 1024,
    height: 768,
    alt: 'The royal entrance: grand marble stairs rising to a golden arched gate, flanked by palms and turquoise banners.',
  },
  magicalTowers: {
    src: '/images/castle/magical-towers.webp',
    width: 1024,
    height: 768,
    alt: 'Tall blue-and-white towers crowned with gold, joined by glowing bridges above a valley of waterfalls.',
  },
  waterfallTerrace: {
    src: '/images/castle/waterfall-terrace.webp',
    width: 1024,
    height: 768,
    alt: 'A flowering terrace with white balustrades where waterfalls spill from the palace into the open sea.',
  },
  serpentAzure: {
    src: '/images/serpents/serpent-azure.webp',
    width: 1024,
    height: 768,
    alt: 'Nalu, a deep-blue sea serpent with violet fins and golden horns, rising calmly from a bright cyan sea.',
  },
  serpentViolet: {
    src: '/images/serpents/serpent-violet.webp',
    width: 1024,
    height: 768,
    alt: 'Velira, a violet sea serpent with a pearl-white crest, coiled in turquoise shallows beneath sunlit cliffs.',
  },
  serpentTide: {
    src: '/images/serpents/serpent-tide.webp',
    width: 1200,
    height: 896,
    alt: 'Thalor, a teal storm serpent with gold-edged scales and glowing cyan runes, rising calmly from dark waves beside jungle cliffs under a violet and amber evening sky, eyes glowing cyan.',
  },
  oceanLandscape: {
    src: '/images/ocean/ocean-landscape.webp',
    width: 2048,
    height: 1024,
    alt: 'A luminous turquoise ocean with sparkling waves and a misty green island on the horizon.',
  },
  underwaterKingdom: {
    src: '/images/ocean/underwater-kingdom.webp',
    width: 1200,
    height: 896,
    alt: 'The underwater kingdom: turquoise coral palaces with golden domes, pearl-and-gold bridges, bright coral gardens and a swirling school of silver fish beneath shafts of sunlight.',
  },
  royalGardens: {
    src: '/images/island/royal-gardens.webp',
    width: 1024,
    height: 768,
    alt: 'The royal gardens: tropical flowers and palms around reflecting pools and golden fountains, the palace beyond.',
  },
  crystalBeach: {
    src: '/images/island/crystal-beach.webp',
    width: 1200,
    height: 896,
    alt: 'Crystal Beach: pearl-white sand and clear turquoise shallows scattered with glowing blue, violet and gold crystals, under palms and a golden evening sky.',
    focus: '50% 70%',
  },
  enchantedForest: {
    src: '/images/island/enchanted-forest.webp',
    width: 1024,
    height: 768,
    alt: 'The ancient forest: giant mossy trees, hanging vines and glowing cyan and violet flowers in shafts of golden light.',
  },
  hiddenWaterfalls: {
    src: '/images/island/hidden-waterfalls.webp',
    width: 877,
    height: 1170,
    alt: 'Hidden waterfalls plunging from mossy cliffs into a glowing turquoise lagoon beneath a soft rainbow.',
  },
};
