'use client';

import { useState } from 'react';
import { Expand } from 'lucide-react';
import { ResponsiveImage } from './responsive-image';
import { ImageLightbox, type LightboxSelection } from './image-lightbox';
import type { ImageAsset } from '@/types/asset';
import type { Locale } from '@/types/locale';
import type { Dictionary } from '@/i18n/get-dictionary';

export function Gallery({
  images,
  locale,
  labels,
  animatePreview = false,
}: {
  images: readonly ImageAsset[];
  locale: Locale;
  labels: Dictionary['ui'];
  animatePreview?: boolean;
}) {
  const [selection, setSelection] = useState<LightboxSelection | null>(null);
  if (!images.length) return null;

  return (
    <div className="gallery">
      <div className="gallery-grid">
        {images.map((image, index) => (
          <button
            key={`${image.src}-${index}`}
            className="gallery-thumbnail"
            type="button"
            aria-label={`${labels.openImage}: ${image.alt[locale]}`}
            aria-haspopup="dialog"
            onClick={(event) =>
              setSelection({ index, trigger: event.currentTarget })
            }
          >
            <ResponsiveImage
              asset={{ ...image, priority: 'deferred' }}
              locale={locale}
              sizes="(min-width: 768px) 50vw, 100vw"
            />
            <span className="gallery-expand">
              <Expand size={20} aria-hidden="true" />
            </span>
          </button>
        ))}
      </div>
      {selection && (
        <ImageLightbox
          images={images}
          selection={selection}
          locale={locale}
          labels={labels}
          animated={animatePreview}
          onClose={() => setSelection(null)}
        />
      )}
    </div>
  );
}
