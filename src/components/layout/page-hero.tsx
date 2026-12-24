import { Container } from './container';
import { HeroMeta } from './hero-meta';
import { Breadcrumb } from '@/components/ui/breadcrumb';
import { ResponsiveImage } from '@/components/media/responsive-image';
import { getDictionary } from '@/i18n/get-dictionary';
import { preloadCriticalImage } from '@/lib/preload';
import { route } from '@/lib/routes';
import type { ImageAsset } from '@/types/asset';
import type { Locale } from '@/types/locale';
export function PageHero({
  locale,
  title,
  description,
  eyebrow,
  image,
  code,
  breadcrumbs,
  metaNumber,
}: {
  locale: Locale;
  title: string;
  description: string;
  eyebrow: string;
  image: ImageAsset;
  code: string;
  breadcrumbs?: readonly { label: string; href?: string }[];
  metaNumber?: '04';
}) {
  const d = getDictionary(locale);
  const hero: ImageAsset = { ...image, priority: 'critical' };
  const sizes = '(min-width: 1440px) 1280px, 100vw';
  preloadCriticalImage(hero, sizes);
  return (
    <section className="support-hero" data-page-section={code}>
      <Container>
        <Breadcrumb
          label={d.ui.breadcrumb}
          items={
            breadcrumbs ?? [
              { label: d.nav.home, href: route(locale) },
              { label: eyebrow },
            ]
          }
        />
        {metaNumber && <HeroMeta number={metaNumber} label={eyebrow} />}
        <div className="support-hero-copy">
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="support-hero-heading">
            <span className="support-title-mask support-heading-mask">
              <span data-page-title>{title}</span>
            </span>
          </h1>
          <p className="lead">{description}</p>
        </div>
        <figure className="support-hero-figure">
          <div className="support-image-frame" data-page-hero-image>
            <ResponsiveImage asset={hero} locale={locale} sizes={sizes} />
          </div>
          <figcaption className="caption">
            {image.placeholder
              ? d.supporting.common.illustration
              : image.alt[locale]}
          </figcaption>
        </figure>
      </Container>
    </section>
  );
}
