import { SupportingPage } from '@/components/layout/supporting-page';
import { HeroMeta } from '@/components/layout/hero-meta';
import { assets } from '@/assets/manifest';
import { projects } from '@/content/projects';
import { Container } from '@/components/layout/container';
import { ContactCta } from '@/components/layout/contact-cta';
import { EditorialImage } from '@/components/media/editorial-image';
import { Gallery } from '@/components/media/gallery';
import { Breadcrumb } from '@/components/ui/breadcrumb';
import { TextLink } from '@/components/ui/text-link';
import { getDictionary } from '@/i18n/get-dictionary';
import { canDisplayContent, isDevelopment } from '@/lib/content-visibility';
import { preloadCriticalImage } from '@/lib/preload';
import { route } from '@/lib/routes';
import type { Project } from '@/types/project';
import type { Locale } from '@/types/locale';
import '@/styles/editorial.css';
import './projects.css';

export function ProjectDetail({
  project,
  locale,
}: {
  project: Project;
  locale: Locale;
}) {
  const d = getDictionary(locale);
  const t = d.supporting.detail;
  const visible = canDisplayContent(project.status);
  const translation = project.translations[locale];
  const title = visible ? translation.title : t.pendingTitle;
  const description = visible ? translation.description : t.pendingBody;
  const category =
    visible && project.category ? d.projectCategories[project.category] : null;
  const info = visible
    ? [
        { label: t.client, value: project.client },
        { label: t.location, value: project.location },
        { label: t.category, value: category },
      ].filter(({ value }) => value)
    : [];
  const peers = projects.filter((entry) => entry.status === 'verified');
  const position = peers.findIndex((entry) => entry.slug === project.slug);
  const next =
    position >= 0 && peers.length > 1
      ? peers[(position + 1) % peers.length]
      : undefined;
  const hero = {
    ...(visible ? project.cover : assets.project),
    priority: 'critical',
  } as const;
  const sizes = '(min-width: 1440px) 1280px, 100vw';
  preloadCriticalImage(hero, sizes);

  return (
    <SupportingPage
      profile="project"
      className="editorial-page project-detail"
      key={project.slug}
    >
      <header className="detail-opening">
        <Container>
          <Breadcrumb
            label={d.ui.breadcrumb}
            items={[
              { label: d.nav.home, href: route(locale) },
              { label: d.nav.projects, href: route(locale, 'projects') },
              { label: title },
            ]}
          />
          <HeroMeta number="03" label={d.nav.projects} />
          <h1 className="support-hero-heading">
            <span className="support-heading-mask">
              <span data-project-title>{title}</span>
            </span>
          </h1>
          {visible && project.status === 'draft' && (
            <p className="caption">{d.draft}</p>
          )}
          <EditorialImage asset={hero} locale={locale} sizes={sizes} />
        </Container>
      </header>
      <section className="section detail-content">
        <Container className="detail-columns">
          <div>
            <h2>{t.overview}</h2>
            <p className="editorial-lead">{description}</p>
          </div>
          {!!info.length && (
            <dl className="detail-facts">
              {info.map(({ label, value }) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          )}
        </Container>
      </section>
      {visible && !!translation.scope?.length && (
        <section className="section detail-content">
          <Container className="detail-columns">
            <h2>{t.scope}</h2>
            <ul className="detail-links" role="list">
              {translation.scope.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Container>
        </section>
      )}
      {visible && !!translation.journey?.length && (
        <section className="section detail-content">
          <Container className="detail-columns">
            <h2>{t.journey}</h2>
            <ol className="detail-links" role="list">
              {translation.journey.map((entry) => (
                <li key={entry.title}>
                  {entry.date && <p className="caption">{entry.date}</p>}
                  <h3>{entry.title}</h3>
                  <p>{entry.description}</p>
                  {entry.image && (
                    <EditorialImage
                      asset={entry.image}
                      locale={locale}
                      sizes="(min-width: 900px) 50vw, 100vw"
                    />
                  )}
                </li>
              ))}
            </ol>
          </Container>
        </section>
      )}
      {visible && !!project.gallery.length && (
        <section className="section detail-content">
          <Container>
            <h2>{t.gallery}</h2>
            <Gallery
              animatePreview
              images={project.gallery}
              locale={locale}
              labels={d.ui}
            />
          </Container>
        </section>
      )}
      {isDevelopment && !project.gallery.length && (
        <section className="section detail-content">
          <Container>
            <h2>{t.galleryPreview}</h2>
            <p>{t.galleryPreviewBody}</p>
            <Gallery
              animatePreview
              images={[
                assets.factoryInterior,
                assets.factoryExterior,
                assets.commercialMayong,
              ]}
              locale={locale}
              labels={d.ui}
            />
          </Container>
        </section>
      )}
      {visible && translation.outcome && (
        <section className="section detail-content">
          <Container className="detail-columns">
            <h2>{t.outcome}</h2>
            <p>{translation.outcome}</p>
          </Container>
        </section>
      )}
      {next && (
        <section className="section detail-related">
          <Container className="detail-columns">
            <div>
              <p className="eyebrow">{t.next}</p>
              <h2>{next.translations[locale].title}</h2>
              <TextLink href={route(locale, `projects/${next.slug}`)}>
                {d.ui.viewProject}
              </TextLink>
            </div>
            <EditorialImage
              asset={next.cover}
              locale={locale}
              sizes="(min-width: 900px) 50vw, 100vw"
            />
          </Container>
        </section>
      )}
      <ContactCta locale={locale} code="D-09" />
    </SupportingPage>
  );
}
