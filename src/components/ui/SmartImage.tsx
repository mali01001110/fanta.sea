import { useState, type CSSProperties } from 'react';
import { assets } from '../../data/assets';
import type { AssetKey } from '../../types/content';
import './ui.css';

interface SmartImageProps {
  asset: AssetKey;
  className?: string;
  style?: CSSProperties;
  /** Above-the-fold images load eagerly with high priority. */
  priority?: boolean;
  sizes?: string;
  /** Override alt text (e.g. empty for decorative duplicates). */
  alt?: string;
}

/**
 * Registry-backed image. Art-directed sources render through <picture>.
 * If the file fails to load it renders an honest, labeled placeholder instead of a broken image icon.
 */
export function SmartImage({ asset, className, style, priority = false, sizes, alt }: SmartImageProps) {
  const meta = assets[asset];
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className={`img-placeholder ${className ?? ''}`} style={style} role="img" aria-label={alt ?? meta.alt}>
        <span>Artwork unavailable</span>
        <small>{meta.src}</small>
      </div>
    );
  }

  const img = (
    <img
      className={className}
      style={{ objectPosition: meta.focus, ...style }}
      src={meta.src}
      srcSet={meta.srcSet}
      width={meta.width}
      height={meta.height}
      alt={alt ?? meta.alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      fetchPriority={priority ? 'high' : 'auto'}
      sizes={sizes}
      onError={() => setFailed(true)}
      draggable={false}
    />
  );

  if (!meta.sources?.length) return img;

  return (
    <picture className="smart-picture">
      {meta.sources.map((source) => (
        <source
          key={source.media}
          media={source.media}
          srcSet={source.srcSet}
          sizes={source.sizes ?? sizes}
          width={source.width}
          height={source.height}
        />
      ))}
      {img}
    </picture>
  );
}
