import type { Metadata } from 'next';
import { locales } from '@/i18n/config';
import { getDictionary, resolveLocale } from '@/i18n/get-dictionary';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { fontVariables, fontStyles } from '@/config/fonts';
import { site } from '@/config/site';
import { assets } from '@/assets/manifest';
import { preloadCriticalImage } from '@/lib/preload';
import '@/styles/globals.css';
export const dynamicParams = false;
export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const locale = await resolveLocale(params);
  return {
    title: { default: site.companyName, template: `%s | ${site.name}` },
    description: getDictionary(locale).hero.description,
  };
}
export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const locale = await resolveLocale(params);
  const d = getDictionary(locale);
  preloadCriticalImage(assets.logo, '128px');
  return (
    <html
      lang={locale === 'zh-cn' ? 'zh-CN' : locale}
      className={fontVariables}
      style={fontStyles}
    >
      <body>
        <a className="skip-link" href="#main">
          {d.skip}
        </a>
        <Header locale={locale} />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <Footer locale={locale} />
      </body>
    </html>
  );
}
