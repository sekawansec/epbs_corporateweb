import { createPageMetadata } from '@/lib/seo';
import type { Metadata } from 'next';
import { ExpertisePage } from '@/features/expertise/expertise-page';
import { getDictionary, resolveLocale } from '@/i18n/get-dictionary';
export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const d = getDictionary(locale);
  return createPageMetadata(locale, 'expertise', {
    title: d.nav.expertise,
    description: d.supporting.expertise.intro,
  });
}
export default async function Page({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  return <ExpertisePage locale={await resolveLocale(params)} />;
}
