import type { Metadata, MetadataRoute } from 'next';
import { assets } from '@/assets/manifest';
import { site, getSiteOrigin } from '@/config/site';
import { company } from '@/content/company';
import { projects } from '@/content/projects';
import { services } from '@/content/services';
import { defaultLocale, locales } from '@/i18n/config';
import { route, type PagePath } from './routes';
import type { Locale } from '@/types/locale';
const ogLocales: Record<Locale, string> = {
  id: 'id_ID',
  en: 'en_US',
  'zh-cn': 'zh_CN',
};
function languageUrls(origin: string, path: PagePath = '') {
  return Object.fromEntries([
    ...locales.map((locale) => [
      locale === 'zh-cn' ? 'zh-CN' : locale,
      new URL(route(locale, path), origin).href,
    ]),
    ['x-default', new URL('/', origin).href],
  ]);
}
export function createPageMetadata(
  locale: Locale,
  path: PagePath,
  input: { title: string; description: string; published?: boolean },
): Metadata {
  const origin = getSiteOrigin();
  const title = path
    ? `${input.title} | ${site.name}`
    : `${site.name} — ${company.sector[locale]}`;
  const canonical = origin
    ? new URL(route(locale, path), origin).href
    : undefined;
  const images = origin
    ? [
        {
          url: new URL(assets.socialPreview.src, origin).href,
          width: assets.socialPreview.width,
          height: assets.socialPreview.height,
          alt: assets.socialPreview.alt[locale],
        },
      ]
    : undefined;
  return {
    title: { absolute: title },
    description: input.description,
    icons: {
      icon: { url: '/images/brand/favicon.ico', type: 'image/x-icon' },
    },
    metadataBase: origin ? new URL(origin) : null,
    alternates: origin
      ? { canonical, languages: languageUrls(origin, path) }
      : null,
    robots: {
      index:
        !!origin &&
        input.published !== false &&
        process.env.NODE_ENV === 'production',
      follow: true,
    },
    openGraph: {
      type: 'website',
      siteName: site.name,
      title,
      description: input.description,
      url: canonical,
      locale: ogLocales[locale],
      alternateLocale: locales
        .filter((entry) => entry !== locale)
        .map((entry) => ogLocales[entry]),
      images,
    },
    twitter: {
      card: images ? 'summary_large_image' : 'summary',
      title,
      description: input.description,
      images: images?.map((image) => image.url),
    },
  };
}
export function createEntryMetadata(): Metadata {
  const origin = getSiteOrigin();
  const description = `${site.companyName} — ${company.sector[defaultLocale]}`;
  const base = createPageMetadata(defaultLocale, '', {
    title: site.companyName,
    description: company.sector[defaultLocale],
  });
  return {
    ...base,
    title: { absolute: site.companyName },
    description,
    alternates: origin
      ? {
          canonical: new URL('/', origin).href,
          languages: languageUrls(origin),
        }
      : null,
    twitter: {
      ...base.twitter,
      title: site.companyName,
      description,
    },
    openGraph: {
      ...base.openGraph,
      title: site.companyName,
      description,
      url: origin ? new URL('/', origin).href : undefined,
    },
  };
}
export function createSitemap(): MetadataRoute.Sitemap {
  const origin = getSiteOrigin();
  if (!origin) return [];
  const pages: PagePath[] = [
    '',
    'about',
    'expertise',
    'projects',
    'contact',
    ...services
      .filter((service) => service.status === 'verified')
      .map((service): PagePath => `expertise/${service.id}`),
    ...projects
      .filter((project) => project.status === 'verified')
      .map((project): PagePath => `projects/${project.slug}`),
  ];
  return [
    {
      url: new URL('/', origin).href,
      alternates: { languages: languageUrls(origin) },
    },
    ...locales.flatMap((locale) =>
      pages.map((path) => ({
        url: new URL(route(locale, path), origin).href,
        alternates: { languages: languageUrls(origin, path) },
      })),
    ),
  ];
}
export function createRobots(): MetadataRoute.Robots {
  const origin = getSiteOrigin();
  return origin && process.env.NODE_ENV === 'production'
    ? {
        rules: {
          userAgent: '*',
          allow: '/',
          disallow: ['/404', '/404.html', '/_not-found/'],
        },
        sitemap: new URL('/sitemap.xml', origin).href,
      }
    : { rules: { userAgent: '*', disallow: '/' } };
}
