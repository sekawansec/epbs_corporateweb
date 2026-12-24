import { createPageMetadata } from '@/lib/seo';
import type { Metadata } from 'next';
import { AboutPage } from '@/features/about/about-page';
import { getDictionary, resolveLocale } from '@/i18n/get-dictionary';
export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const d = getDictionary(locale);
  return createPageMetadata(locale, 'about', {
    title: d.nav.about,
    description: d.supporting.about.intro,
  });
}
export default async function Page({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  return <AboutPage locale={await resolveLocale(params)} />;
}
