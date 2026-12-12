import type {
  Chapter,
  GalleryItem,
  Guardian,
  IslandCard,
  KingdomLocation,
  LightingMode,
  PrincessTopic,
} from '../types/content';

export const BRAND = 'FANTA.SEA';
export const TITLE = 'Kingdom of the Twin Suns';
export const TAGLINE = 'Beyond the Ocean Lies a Kingdom of Magic.';

/** The eight chapters of the site, in page order. Ids match the section ids. */
export const chapters: Chapter[] = [
  { id: 'hero', numeral: 'I', title: 'Overture', art: 'heroPanorama' },
  { id: 'island', numeral: 'II', title: 'The Isle', art: 'oceanLandscape' },
  { id: 'princess', numeral: 'III', title: 'The Sovereign', art: 'princessPortrait' },
  { id: 'guardians', numeral: 'IV', title: 'The Three Wardens', art: 'serpentAzure' },
  { id: 'castle', numeral: 'V', title: 'The Citadel', art: 'castlePanorama' },
  { id: 'explore', numeral: 'VI', title: 'The Royal Chart', art: 'hiddenWaterfalls' },
  { id: 'suns', numeral: 'VII', title: 'The Hour of Two Suns', art: 'twinSunsSky' },
  { id: 'journey', numeral: 'VIII', title: 'The Crossing', art: 'crystalBeach' },
];

export function chapterOf(id: Chapter['id']): Chapter {
  return chapters.find((chapter) => chapter.id === id) ?? chapters[0];
}

export const islandCards: IslandCard[] = [
  {
    id: 'castle',
    title: 'Royal Castle',
    blurb: 'Blue spires and pearl-white walls above three waterfalls, its windows lit by tide-light.',
    image: 'castlePanorama',
    discover: 'castle',
  },
  {
    id: 'ocean',
    title: 'Enchanted Ocean',
    blurb: 'A cyan sea that glows at its edges, where sunken palaces keep the oldest songs.',
    image: 'oceanLandscape',
    discover: 'underwater',
  },
  {
    id: 'forest',
    title: 'Ancient Forest',
    blurb: 'Trees older than the crown, whose flowers open only when both suns are high.',
    image: 'enchantedForest',
    discover: 'forest',
  },
  {
    id: 'gardens',
    title: 'Royal Gardens',
    blurb: 'Golden fountains and reflecting pools, tended by the princess and her python, Sabu.',
    image: 'royalGardens',
    discover: 'gardens',
  },
  {
    id: 'waterfalls',
    title: 'Hidden Waterfalls',
    blurb: 'A secret lagoon where rainbows linger and the water hums with old magic.',
    image: 'hiddenWaterfalls',
    discover: 'waterfalls',
  },
  {
    id: 'beach',
    title: 'Crystal Beach',
    blurb: 'White sand where the tide leaves singing crystals, each one a wish returned by the sea.',
    image: 'crystalBeach',
    discover: 'beach',
  },
];

export const locations: KingdomLocation[] = [
  {
    id: 'castle',
    name: 'Royal Castle',
    epithet: 'Seat of the Siren Crown',
    image: 'castlePanorama',
    lore: 'Raised from coral-stone in a single night of song, the castle gathers the light of both suns in its blue spires and gives it back to the sea at dusk. Its three waterfalls are said to be the princess’s ancestors, still keeping watch.',
    facts: [
      { label: 'Towers', value: 'Seven, one for each tide' },
      { label: 'Keepers', value: 'The Pearl Guard' },
      { label: 'Open', value: 'From first light to twin dusk' },
    ],
    map: { x: 52, y: 40 },
  },
  {
    id: 'forest',
    name: 'Enchanted Forest',
    epithet: 'Where the Old Roots Listen',
    image: 'enchantedForest',
    lore: 'Beneath a canopy older than memory, flowers glow cyan and violet whenever someone speaks the truth. Travelers leave small promises in the roots, and the forest keeps every one.',
    facts: [
      { label: 'Age', value: 'Older than the crown' },
      { label: 'Guide', value: 'Follow the cyan blooms' },
      { label: 'Beware', value: 'Paths that rearrange at dusk' },
    ],
    map: { x: 26, y: 34 },
  },
  {
    id: 'gardens',
    name: 'Royal Gardens',
    epithet: 'The Princess’s Sanctuary',
    image: 'royalGardens',
    lore: 'Each fountain is fed by a different spring of the island, and each pool reflects a different sky. This is where Sabu, the golden python, suns himself on the warm marble.',
    facts: [
      { label: 'Fountains', value: 'Twelve golden basins' },
      { label: 'Blooms', value: 'Night-orchid and sun-lily' },
      { label: 'Favourite of', value: 'Sabu the python' },
    ],
    map: { x: 64, y: 58 },
  },
  {
    id: 'waterfalls',
    name: 'Hidden Waterfalls',
    epithet: 'The Lagoon of Rainbows',
    image: 'hiddenWaterfalls',
    lore: 'Only those the island trusts can find this lagoon. Its water glows from within, and those who bathe here dream of the deep kingdom for seven nights.',
    facts: [
      { label: 'Falls', value: 'Five veils of water' },
      { label: 'Glow', value: 'Bioluminescent shallows' },
      { label: 'Path', value: 'Revealed by the serpents' },
    ],
    map: { x: 34, y: 66 },
  },
  {
    id: 'beach',
    name: 'Crystal Beach',
    epithet: 'Shore of Returned Wishes',
    image: 'crystalBeach',
    lore: 'The tide carries crystals up from the drowned palaces below. Hold one to your ear and you will hear the wish someone made at sea a hundred years ago.',
    facts: [
      { label: 'Sand', value: 'Pearl-white, always warm' },
      { label: 'Crystals', value: 'Blue, gold and violet' },
      { label: 'Best at', value: 'Golden evening light' },
    ],
    map: { x: 78, y: 74 },
  },
  {
    id: 'underwater',
    name: 'Underwater Kingdom',
    epithet: 'The Palace Beneath the Waves',
    image: 'underwaterKingdom',
    lore: 'Before the island rose, the siren court lived here among glowing coral halls. The sea serpents still guard its gates, and on still nights its lights shine up through the waves.',
    facts: [
      { label: 'Depth', value: 'Nine fathoms of light' },
      { label: 'Gatekeepers', value: 'Nalu & Velira' },
      { label: 'Entry', value: 'By royal song only' },
    ],
    map: { x: 86, y: 30 },
  },
];

export const princessTopics: PrincessTopic[] = [
  {
    id: 'identity',
    label: 'Royal Identity',
    title: 'Princess Amara Seyi, Siren of the Twin Suns',
    body: [
      'Amara is the twenty-first ruler of FANTA.SEA, born on the one morning each century when both suns rise from the same wave. She rules from the castle, but she is most often found barefoot on the shore, listening to the tide.',
      'Her crown is set with turquoise drawn from the underwater kingdom, and her jewelry carries the gold of every island that ever called the sea its mother.',
    ],
    highlights: ['21st ruler of the island', 'Born at the Twin Dawn', 'Speaks the tongue of tides'],
  },
  {
    id: 'python',
    label: 'Python Companion',
    title: 'Sabu, the Golden Python',
    body: [
      'Sabu has rested on the princess’s shoulders since she was a child. His golden, brown and dark patterned scales are said to map the island’s hidden paths, and he is the only one allowed to sleep on the throne.',
      'Calm and watchful, Sabu senses storms long before the serpents rise, and warns the princess with a gentle tightening around her shoulders.',
    ],
    highlights: ['Patterned golden scales', 'Senses coming storms', 'Keeper of hidden paths'],
  },
  {
    id: 'magic',
    label: 'Ocean Magic',
    title: 'The Song That Moves the Sea',
    body: [
      'Like the river and sea spirits of old stories, Amara’s magic is music. Her voice can calm a typhoon, lift a drowned ship back into the light, or open the shimmering gates of the deep kingdom.',
      'When she sings at noon, the ocean around the island glows cyan, and the twin suns seem to lean closer to listen.',
    ],
    highlights: ['Tide-song and storm-calming', 'Opens the gates of the deep', 'Makes the shallows glow'],
  },
  {
    id: 'powers',
    label: 'Royal Powers',
    title: 'Sovereign of Serpents and Suns',
    body: [
      'The great sea serpents answer only to the crown. With a gesture Amara can call them to rise and ring the island, or send them out to guide lost sailors home.',
      'She also holds the Twin Sun Seal, which lets her shape the island’s light: soft morning gold, bright noon, or a violet-gold evening.',
    ],
    highlights: ['Commands the serpent guardians', 'Bearer of the Twin Sun Seal', 'Guide of lost sailors'],
  },
  {
    id: 'history',
    label: 'Kingdom History',
    title: 'A Kingdom Raised by Song',
    body: [
      'The legends say the island was once a palace beneath the waves. When the second sun was born, the first siren queen sang the seafloor upward into the light, and FANTA.SEA was born.',
      'Since then, twenty siren rulers have kept the peace between the island, the sea and the serpents. Their names are written in gold on the Waterfall Terrace.',
    ],
    highlights: ['Raised from the seafloor', '20 rulers before Amara', 'Names kept on the Waterfall Terrace'],
  },
];

export const guardians: Guardian[] = [
  {
    id: 'nalu',
    name: 'Nalu',
    title: 'The Azure Warden',
    image: 'serpentAzure',
    role: 'Guardian of the Eastern Reef',
    summary: 'The eldest serpent, whose rising marks the start of every royal festival.',
    history:
      'Nalu was the first creature to answer the siren queen’s song when the island rose. Ever since, the Azure Warden has circled the eastern reef, and its violet fins are the first thing sailors see when they reach FANTA.SEA.',
    abilities: [
      { name: 'Tidecall', detail: 'Raises or calms the sea within sight of the castle.' },
      { name: 'Azure Ward', detail: 'Wraps the reef in a dome of cyan light that no storm can cross.' },
      { name: 'Coral Mending', detail: 'Heals broken reefs and lost shells with a single breath.' },
    ],
  },
  {
    id: 'velira',
    name: 'Velira',
    title: 'The Violet Oracle',
    image: 'serpentViolet',
    role: 'Keeper of the Shallows',
    summary: 'A gentle seer who coils in the warm lagoons and reads the future in the foam.',
    history:
      'Velira guards the shallows and the hidden waterfalls. The princess consults her before every great decision, and her pearl-white crest glows whenever a true path is chosen.',
    abilities: [
      { name: 'Foam Reading', detail: 'Sees possible futures in the patterns of breaking waves.' },
      { name: 'Pearl Song', detail: 'A lullaby that brings sleep to anything with a heartbeat.' },
      { name: 'Mist Veil', detail: 'Hides the island’s secret places from unwelcome eyes.' },
    ],
  },
  {
    id: 'thalor',
    name: 'Thalor',
    title: 'The Storm Tide',
    image: 'serpentTide',
    role: 'Sentinel of the Outer Deep',
    summary: 'The fiercest guardian, who rides the storms at the edge of the world.',
    history:
      'Thalor patrols the dark outer waters where storms are born. Fearsome to invaders but loyal to the crown, the Storm Tide has turned back armadas with a single roar that echoes for a hundred leagues.',
    abilities: [
      { name: 'Stormbreak', detail: 'Splits a gathering storm in two before it reaches land.' },
      { name: 'Wave Wall', detail: 'Lifts the sea into a cliff of water around the island.' },
      { name: 'Deep Sight', detail: 'Sees clearly through the darkest water and the darkest night.' },
    ],
  },
];

export const castleGallery: GalleryItem[] = [
  {
    id: 'entrance',
    title: 'Royal Entrance',
    caption: 'Golden gates open only to those who arrive by sea and greet the serpents.',
    image: 'royalEntrance',
  },
  {
    id: 'throne',
    title: 'Throne Hall',
    caption: 'The seashell throne, its floor of living light reflecting the windows onto the deep.',
    image: 'throneHall',
  },
  {
    id: 'towers',
    title: 'Magical Towers',
    caption: 'Seven spires linked by bridges of light, each tuned to a different tide.',
    image: 'magicalTowers',
  },
  {
    id: 'gardens',
    title: 'Royal Gardens',
    caption: 'Fountains of island gold where the princess walks each evening with Sabu.',
    image: 'royalGardens',
  },
  {
    id: 'terrace',
    title: 'Waterfall Terrace',
    caption: 'Where the names of twenty siren rulers are written in gold above the falling water.',
    image: 'waterfallTerrace',
  },
];

export const lightingModes: LightingMode[] = [
  {
    id: 'morning',
    label: 'Morning Light',
    description: 'A bright cyan sky and a gentle golden glow as both suns climb from the sea.',
    overlay: 'linear-gradient(180deg, rgba(22,217,238,0.22) 0%, rgba(242,250,255,0.05) 55%, rgba(243,207,131,0.18) 100%)',
    filter: 'saturate(1.05) brightness(1.04) hue-rotate(-6deg)',
    halo: 0.45,
    accent: '#16D9EE',
  },
  {
    id: 'radiance',
    label: 'Twin Sun Radiance',
    description: 'High noon. Both suns at full strength, a deeper blue sky and the sea sparkling.',
    overlay: 'linear-gradient(180deg, rgba(18,107,250,0.18) 0%, rgba(242,250,255,0.10) 50%, rgba(22,217,238,0.12) 100%)',
    filter: 'saturate(1.25) brightness(1.12) contrast(1.06)',
    halo: 1,
    accent: '#F2FAFF',
  },
  {
    id: 'evening',
    label: 'Golden Evening',
    description: 'Warm golden light with soft violet accents as the twin suns sink together.',
    overlay: 'linear-gradient(180deg, rgba(118,84,214,0.34) 0%, rgba(243,207,131,0.26) 55%, rgba(201,120,60,0.30) 100%)',
    filter: 'saturate(1.15) brightness(0.96) sepia(0.28) hue-rotate(-12deg)',
    halo: 0.75,
    accent: '#F3CF83',
  },
];
