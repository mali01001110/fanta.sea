export type AssetKey =
  | 'heroPanorama'
  | 'twinSunsSky'
  | 'princessFullBody'
  | 'princessPortrait'
  | 'castlePanorama'
  | 'throneHall'
  | 'royalEntrance'
  | 'magicalTowers'
  | 'waterfallTerrace'
  | 'serpentAzure'
  | 'serpentViolet'
  | 'serpentTide'
  | 'oceanLandscape'
  | 'underwaterKingdom'
  | 'royalGardens'
  | 'crystalBeach'
  | 'enchantedForest'
  | 'hiddenWaterfalls';

/** An art-directed alternative served through <picture> (e.g. a portrait crop for tall viewports). */
export interface ImageSource {
  media: string;
  srcSet: string;
  /** Overrides the image's `sizes` for this source (e.g. to cap density on small phones). */
  sizes?: string;
  width: number;
  height: number;
}

export interface ImageAsset {
  src: string;
  width: number;
  height: number;
  alt: string;
  /** CSS object-position used when the image is cropped by object-fit: cover. */
  focus?: string;
  /** Responsive candidates for the default source, e.g. "/a-1376.webp 1376w, /a.webp 2064w". */
  srcSet?: string;
  /** Art-directed alternatives, checked in order before the default source. */
  sources?: ImageSource[];
}

export type NavId = 'hero' | 'island' | 'princess' | 'guardians' | 'castle' | 'explore' | 'suns' | 'journey';

/** One chapter of the "Tidal Atlas": every page section is presented as a numbered chapter. */
export interface Chapter {
  id: NavId;
  numeral: string;
  title: string;
  /** Artwork previewed in the navigation index. */
  art: AssetKey;
}

export type LocationId = 'castle' | 'forest' | 'gardens' | 'waterfalls' | 'beach' | 'underwater';

export interface KingdomLocation {
  id: LocationId;
  name: string;
  epithet: string;
  image: AssetKey;
  lore: string;
  facts: { label: string; value: string }[];
  /** Hotspot position on the explorer map, in % of the map box. */
  map: { x: number; y: number };
}

export interface IslandCard {
  id: string;
  title: string;
  blurb: string;
  image: AssetKey;
  discover: LocationId;
}

export interface PrincessTopic {
  id: string;
  label: string;
  title: string;
  body: string[];
  highlights: string[];
}

export interface Guardian {
  id: string;
  name: string;
  title: string;
  image: AssetKey;
  role: string;
  summary: string;
  history: string;
  abilities: { name: string; detail: string }[];
}

export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  image: AssetKey;
}

export type LightingModeId = 'morning' | 'radiance' | 'evening';

export interface LightingMode {
  id: LightingModeId;
  label: string;
  description: string;
  /** Overlay gradient painted over the twin-suns panorama. */
  overlay: string;
  /** Static CSS filter baked into this mode's own image layer (layers crossfade by opacity; the filter never animates). */
  filter: string;
  halo: number;
  accent: string;
}
