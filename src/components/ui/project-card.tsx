import { ArrowUpRight } from 'lucide-react';
import { getDictionary } from '@/i18n/get-dictionary';
import { route } from '@/lib/routes';
import { ResponsiveImage } from '@/components/media/responsive-image';
import type { Project } from '@/types/project';
import type { Locale } from '@/types/locale';
export function ProjectCard({
  project,
  locale,
  headingLevel = 2,
}: {
  project: Project;
  locale: Locale;
  headingLevel?: 2 | 3;
}) {
  const Heading = headingLevel === 2 ? 'h2' : 'h3';
  const d = getDictionary(locale);
  const t = project.translations[locale];
  return (
    <article className="project-card">
      <a
        className="project-card-link"
        href={route(locale, `projects/${project.slug}`)}
      >
        <div className="project-card-media">
          <ResponsiveImage
            asset={project.cover}
            locale={locale}
            sizes="(min-width: 1200px) 400px, (min-width: 768px) 50vw, 100vw"
          />
        </div>
        <div className="project-card-meta">
          <span>
            {project.category
              ? d.projectCategories[project.category]
              : d.ui.categoryPending}
          </span>
          {project.status === 'draft' && (
            <span className="draft">{d.draft}</span>
          )}
        </div>
        <Heading>{t.title}</Heading>
        {project.status === 'verified' && project.location && (
          <p className="caption">{project.location}</p>
        )}
        <p className="lead">{t.description}</p>
        <span className="project-card-action">
          {d.ui.viewProject}
          <ArrowUpRight size={18} aria-hidden="true" />
        </span>
      </a>
    </article>
  );
}
