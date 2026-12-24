'use client';
import { useState } from 'react';
import type { ImageAsset } from '@/types/asset';
import type { Locale } from '@/types/locale';
// Native img preserves responsive srcSet selection and static-host compatibility.
/* eslint-disable @next/next/no-img-element */
export function ResponsiveImage({
  asset,
  locale,
  sizes = '100vw',
  className,
}: {
  asset: ImageAsset;
  locale: Locale;
  sizes?: string;
  className?: string;
}) {
  const [failedSource, setFailedSource] = useState<string | null>(null);
  if (failedSource === asset.src)
    return (
      <div
        role="img"
        aria-label={asset.alt[locale]}
        className={`image-fallback ${className ?? ''}`}
        style={{ aspectRatio: `${asset.width} / ${asset.height}` }}
      >
        {asset.alt[locale]}
      </div>
    );
  return (
    <img
      className={className}
      src={asset.src}
      srcSet={asset.variants
        ?.map((variant) => `${variant.src} ${variant.width}w`)
        .join(', ')}
      sizes={asset.variants?.length ? sizes : undefined}
      width={asset.width}
      height={asset.height}
      alt={asset.alt[locale]}
      loading={
        asset.priority === 'critical' || asset.priority === 'high'
          ? 'eager'
          : 'lazy'
      }
      fetchPriority={asset.priority === 'critical' ? 'high' : 'auto'}
      decoding="async"
      onError={() => setFailedSource(asset.src)}
    />
  );
}
