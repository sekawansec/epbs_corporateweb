'use client';

import { useState } from 'react';
import { Expand } from 'lucide-react';
import { ResponsiveImage } from '@/components/media/responsive-image';
import {
  ImageLightbox,
  type LightboxSelection,
} from '@/components/media/image-lightbox';
import { TextLink } from '@/components/ui/text-link';
import type { ImageAsset } from '@/types/asset';
import type { Locale } from '@/types/locale';
import type { Dictionary } from '@/i18n/get-dictionary';

interface PortfolioItem {
  slug: string;
  href: string;
  category: string | null;
  location: string | null;
  draft: boolean;
  image: ImageAsset;
  title: string;
  description: string;
}

export function ProjectCollection({
  items,
  locale,
  ui,
  featuredSizes,
  draftLabel,
  illustrationLabel,
}: {
  items: readonly PortfolioItem[];
  locale: Locale;
  ui: Dictionary['ui'];
  featuredSizes: string;
  draftLabel: string;
  illustrationLabel: string;
}) {
  const [selection, setSelection] = useState<LightboxSelection | null>(null);

  return (
    <>
      <div className="portfolio-grid">
        {items.map((item, index) => (
          <article className="portfolio-item" key={item.slug}>
            <figure>
              <button
                className="portfolio-preview"
                type="button"
                aria-label={`${ui.openImage} \u00b7 ${item.title}`}
                aria-haspopup="dialog"
                onClick={(event) =>
                  setSelection({ index, trigger: event.currentTarget })
                }
              >
                <ResponsiveImage
                  asset={item.image}
                  locale={locale}
                  sizes={
                    index === 0
                      ? featuredSizes
                      : index % 4 === 1 || index % 4 === 0
                        ? '(min-width: 1440px) 770px, (min-width: 768px) 60vw, 100vw'
                        : '(min-width: 1440px) 480px, (min-width: 768px) 38vw, 100vw'
                  }
                />
                <span className="gallery-expand">
                  <Expand size={19} aria-hidden="true" />
                </span>
              </button>
              {item.image.placeholder && (
                <figcaption className="caption portfolio-media-note">
                  {illustrationLabel}
                </figcaption>
              )}
            </figure>
            <div className="portfolio-item-copy">
              <div>
                <p className="portfolio-item-index caption">
                  {String(index + 1).padStart(2, '0')} /{' '}
                  {String(items.length).padStart(2, '0')}
                </p>
                <h2>
                  <span className="support-heading-mask">
                    <span>{item.title}</span>
                  </span>
                </h2>
                <div className="portfolio-meta caption">
                  {item.category && <span>{item.category}</span>}
                  {item.location && <span>{item.location}</span>}
                  {item.draft && <span>{draftLabel}</span>}
                </div>
              </div>
              <TextLink
                href={item.href}
                aria-label={`${ui.viewProject} \u00b7 ${item.title}`}
              >
                {ui.viewProject}
              </TextLink>
            </div>
          </article>
        ))}
      </div>

      {selection && (
        <ImageLightbox
          animated
          projectPreview
          images={items.map((item) => item.image)}
          captions={items.map((item) => (
            <div className="portfolio-preview-copy" key={item.slug}>
              <h2>{item.title}</h2>
              <div className="portfolio-meta caption">
                {item.category && <span>{item.category}</span>}
                {item.location && <span>{item.location}</span>}
                {item.draft && <span>{draftLabel}</span>}
              </div>
              <p>{item.description}</p>
              {item.image.placeholder && (
                <p className="caption portfolio-media-note">
                  {illustrationLabel}
                </p>
              )}
              <TextLink
                href={item.href}
                aria-label={`${ui.viewProject} \u00b7 ${item.title}`}
              >
                {ui.viewProject}
              </TextLink>
            </div>
          ))}
          selection={selection}
          locale={locale}
          labels={ui}
          title={ui.projectPreview}
          onClose={() => setSelection(null)}
        />
      )}
    </>
  );
}
