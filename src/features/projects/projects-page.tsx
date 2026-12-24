import { SupportingPage } from '@/components/layout/supporting-page';
import { projects } from '@/content/projects';
import { Container } from '@/components/layout/container';
import { ContactCta } from '@/components/layout/contact-cta';
import { getDictionary } from '@/i18n/get-dictionary';
import { canDisplayContent } from '@/lib/content-visibility';
import { preloadCriticalImage } from '@/lib/preload';
import { route } from '@/lib/routes';
import { ProjectCollection } from './project-collection';
import { HeroMeta } from '@/components/layout/hero-meta';
import { Breadcrumb } from '@/components/ui/breadcrumb';
import { ResponsiveImage } from '@/components/media/responsive-image';
import { assets } from '@/assets/manifest';
import type { Locale } from '@/types/locale';
import '@/styles/editorial.css';
import './projects.css';

export function ProjectsPage({ locale }: { locale: Locale }) {
  const d = getDictionary(locale);
  const t = d.supporting.projects;
  const featuredSizes = '(min-width: 1440px) 1280px, 100vw';
  const items = projects
    .filter((project) => canDisplayContent(project.status))
    .sort(
      (a, b) =>
        Number(b.status === 'verified') - Number(a.status === 'verified'),
    )
    .map((project, index) => ({
      slug: project.slug,
      href: route(locale, `projects/${project.slug}`),
      category: project.category && d.projectCategories[project.category],
      location: project.status === 'verified' ? project.location : null,
      draft: project.status === 'draft',
      image: {
        ...project.cover,
        priority: index === 0 ? 'critical' : 'deferred',
      } as const,
      title: project.translations[locale].title,
      description: project.translations[locale].description,
    }));
  const heroImage = items[0]?.image ?? {
    ...assets.project,
    priority: 'critical' as const,
  };
  preloadCriticalImage(heroImage, featuredSizes);

  return (
    <SupportingPage
      profile="projects"
      className="editorial-page portfolio-page"
    >
      <Container>
        <header className="portfolio-opening">
          <Breadcrumb
            label={d.ui.breadcrumb}
            items={[
              { label: d.nav.home, href: route(locale) },
              { label: d.nav.projects },
            ]}
          />
          <HeroMeta number="03" label={d.nav.projects} />
          <div className="portfolio-opening-heading">
            <span className="portfolio-opening-index" aria-hidden="true">
              03
            </span>
            <h1 className="support-hero-heading">
              <span className="support-heading-mask">
                <span data-portfolio-title>{t.title}</span>
              </span>
            </h1>
          </div>
          <div className="portfolio-hero-media">
            <div className="portfolio-hero-frame">
              <ResponsiveImage
                asset={heroImage}
                locale={locale}
                sizes={featuredSizes}
              />
            </div>
            <div className="portfolio-hero-caption caption">
              <span>
                {items.length ? '01' : '00'} /{' '}
                {String(items.length).padStart(2, '0')}
              </span>
              <span>
                {heroImage.placeholder
                  ? d.supporting.common.illustration
                  : heroImage.alt[locale]}
              </span>
            </div>
          </div>
          <div className="portfolio-opening-foot">
            <p>{t.intro}</p>
            <a href="#project-gallery" className="portfolio-explore">
              {t.collection}
              <span aria-hidden="true">&#8600;</span>
            </a>
          </div>
        </header>
        <section
          className="portfolio-gallery"
          id="project-gallery"
          aria-label={t.collection}
        >
          {items.length ? (
            <ProjectCollection
              items={items}
              locale={locale}
              ui={d.ui}
              featuredSizes={featuredSizes}
              draftLabel={d.draft}
              illustrationLabel={d.supporting.common.illustration}
            />
          ) : (
            <p className="portfolio-empty">{t.empty}</p>
          )}
        </section>
      </Container>
      <ContactCta locale={locale} code="P-07" />
    </SupportingPage>
  );
}
