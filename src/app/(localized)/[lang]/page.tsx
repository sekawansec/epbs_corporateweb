import { createPageMetadata } from '@/lib/seo';
import { site } from '@/config/site';
import { getDictionary } from '@/i18n/get-dictionary';
import type { Metadata } from 'next';
import { Home } from '@/features/home/home';
import { resolveLocale } from '@/i18n/get-dictionary';
export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const locale = await resolveLocale(params);
  return createPageMetadata(locale, '', {
    title: site.companyName,
    description: getDictionary(locale).hero.description,
  });
}
export default async function HomePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  return <Home locale={await resolveLocale(params)} />;
}
