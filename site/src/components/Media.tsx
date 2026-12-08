import type { CSSProperties } from 'react';
import type { MediaItem } from '../content';

// Renders an image when `media.src` is set, otherwise a flat colour placeholder in the slot's tone.
export default function Media({ media, className = '', style, eager = false }: { media: Partial<MediaItem>; className?: string; style?: CSSProperties; eager?: boolean }) {
  if (media.video) {
    return (
      <video className={`media ${className}`} src={media.video} poster={media.src || undefined} autoPlay muted loop playsInline preload="auto" aria-label={media.alt || ''} style={style} />
    );
  }
  if (media.src) {
    return (
      <img
        className={`media ${className}`}
        src={media.src}
        alt={media.alt || ''}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={eager ? 'high' : undefined}
        draggable="false"
        style={style}
      />
    );
  }
  return <div className={`media ph ph--${media.tone || 'tea'} ${className}`} role="img" aria-label={media.alt || ''} style={style} />;
}
