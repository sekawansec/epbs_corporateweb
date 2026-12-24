import { preload } from 'react-dom';
import type { ImageAsset } from '@/types/asset';
// Call only from pages that actually render this critical asset.
export function preloadCriticalImage(asset: ImageAsset, sizes = '100vw') {
  if (asset.priority !== 'critical') return;
  preload(asset.src, {
    as: 'image',
    fetchPriority: 'high',
    imageSrcSet: asset.variants
      ?.map((variant) => `${variant.src} ${variant.width}w`)
      .join(', '),
    imageSizes: asset.variants?.length ? sizes : undefined,
  });
}

// Called by the lightbox only while open. Never warm an entire gallery.
export function preloadAdjacentImages(
  images: readonly ImageAsset[],
  index: number,
  sizes: string,
) {
  if (typeof window === 'undefined' || images.length < 2) return;
  const adjacent = new Set([
    (index - 1 + images.length) % images.length,
    (index + 1) % images.length,
  ]);
  adjacent.delete(index);
  adjacent.forEach((position) => {
    const asset = images[position];
    const request = new window.Image();
    request.decoding = 'async';
    request.fetchPriority = 'low';
    request.sizes = sizes;
    if (asset.variants?.length)
      request.srcset = asset.variants
        .map((variant) => `${variant.src} ${variant.width}w`)
        .join(', ');
    request.src = asset.src;
  });
}
