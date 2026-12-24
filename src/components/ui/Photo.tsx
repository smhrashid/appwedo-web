import { PHOTOS, type PhotoKey } from '../../data/photos';
import { assetUrl } from '../../utils/assets';

interface PhotoProps {
  name: PhotoKey;
  /** CSS sizes value describing how wide the photo is shown. */
  sizes?: string;
  /** Load immediately; use for photos visible without scrolling. */
  priority?: boolean;
  /** Set when nearby text already says what the photo shows. */
  decorative?: boolean;
  className?: string;
}

export function Photo({
  name,
  sizes = '(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw',
  priority = false,
  decorative = false,
  className,
}: PhotoProps) {
  const { alt, width, height } = PHOTOS[name];
  const small = assetUrl(`asset/img/photos/${name}-640.webp`);
  const large = assetUrl(`asset/img/photos/${name}-1400.webp`);

  return (
    <img
      className={className}
      sizes={sizes}
      srcSet={`${small} 640w, ${large} 1400w`}
      src={large}
      width={width}
      height={height}
      alt={decorative ? '' : alt}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      decoding="async"
    />
  );
}
