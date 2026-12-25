import { createPageMetadata } from '@/lib/seo';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { projects, getProject } from '@/content/projects';
import { getDictionary, resolveLocale } from '@/i18n/get-dictionary';
import { canDisplayContent } from '@/lib/content-visibility';
import { ProjectDetail } from '@/features/projects/project-detail';
type Props = { params: Promise<{ lang: string; slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return projects
    .filter(({ status }) => canDisplayContent(status))
    .map(({ slug }) => ({ slug }));
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await resolveLocale(params),
    { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const d = getDictionary(locale);
  return createPageMetadata(locale, `projects/${slug}`, {
    title: canDisplayContent(project.status)
      ? project.translations[locale].title
      : d.nav.projects,
    description: canDisplayContent(project.status)
      ? project.translations[locale].description
      : d.supporting.detail.pendingBody,
    published: project.status === 'verified',
  });
}
export default async function Page({ params }: Props) {
  const locale = await resolveLocale(params),
    { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  return <ProjectDetail project={project} locale={locale} />;
}
