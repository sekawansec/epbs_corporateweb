import { ResponsiveImage } from './responsive-image';
import { getDictionary } from '@/i18n/get-dictionary';
import type { ImageAsset } from '@/types/asset';
import type { Locale } from '@/types/locale';

export function EditorialImage({
  asset,
  locale,
  sizes,
  className = '',
}: {
  asset: ImageAsset;
  locale: Locale;
  sizes: string;
  className?: string;
}) {
  return (
    <figure className={`editorial-media ${className}`}>
      <div className="editorial-frame">
        <ResponsiveImage asset={asset} locale={locale} sizes={sizes} />
      </div>
      {asset.placeholder && (
        <figcaption className="caption">
          {getDictionary(locale).supporting.common.illustration}
        </figcaption>
      )}
    </figure>
  );
}
