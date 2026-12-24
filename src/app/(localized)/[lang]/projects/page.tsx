import { createPageMetadata } from '@/lib/seo';
import type { Metadata } from 'next';
import { ProjectsPage } from '@/features/projects/projects-page';
import { getDictionary, resolveLocale } from '@/i18n/get-dictionary';
export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const d = getDictionary(locale);
  return createPageMetadata(locale, 'projects', {
    title: d.nav.projects,
    description: d.supporting.projects.intro,
  });
}
export default async function Page({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  return <ProjectsPage locale={await resolveLocale(params)} />;
}
