import { isDevelopment } from '@/lib/content-visibility';
import { ArrowDown, ArrowUpRight, FileText } from 'lucide-react';
import { assets } from '@/assets/manifest';
import { company } from '@/content/company';
import { projects } from '@/content/projects';
import { services } from '@/content/services';
import { getHomeContent } from '@/content/home';
import { ResponsiveImage } from '@/components/media/responsive-image';
import { HeroVideo } from '@/components/media/hero-video';
import { getDictionary } from '@/i18n/get-dictionary';
import { route } from '@/lib/routes';
import { preloadCriticalImage } from '@/lib/preload';
import { Container } from '@/components/layout/container';
import { Section } from '@/components/layout/section';
import { SectionHeading } from '@/components/ui/section-heading';
import { TextLink } from '@/components/ui/text-link';
import { Button } from '@/components/ui/button';
import { DesignPreview } from '@/components/ui/design-preview';
import { HomeExperience } from './home-experience';
import type { Locale } from '@/types/locale';
import './home.css';

export function Home({ locale }: { locale: Locale }) {
  const d = getDictionary(locale);
  const t = getHomeContent(locale);
  const illustrations = [
    assets.factoryInterior,
    assets.factoryExterior,
    assets.commercialMayong,
  ];
  const verifiedFeatured = projects.filter(
    (project) => project.featured && project.status === 'verified',
  );
  // Never silently promote an unverified reference into a verified featured project.
  const documentedSelection = projects.filter(
    (project) => project.status === 'verified',
  );
  const selection = verifiedFeatured.length
    ? verifiedFeatured
    : documentedSelection.length
      ? documentedSelection
      : isDevelopment
        ? projects.filter((project) => project.status === 'draft').slice(0, 3)
        : [];
  const isDocumentedSelection =
    !verifiedFeatured.length && !!documentedSelection.length;
  const isDraftSelection =
    !verifiedFeatured.length &&
    !documentedSelection.length &&
    isDevelopment &&
    !!selection.length;
  const approvedProcess = company.workProcess.filter(
    (step) => step.status === 'verified',
  );
  const approachSteps = approvedProcess.length
    ? approvedProcess.map((step) => ({
        title: step.title[locale],
        body: step.description[locale],
      }))
    : isDevelopment
      ? t.approach.steps
      : [];
  const expertiseScenes = services
    .filter((service) => service.status === 'verified')
    .map((service) => ({
      title: service.title[locale],
      body: service.description?.[locale] ?? '',
      image: service.cover,
    }));
  preloadCriticalImage(assets.heroVideo?.poster ?? assets.hero);
  return (
    <>
      <HomeExperience>
        <div className="home-hero-transition" data-hero-transition>
          <section
            className="hero home-hero"
            data-home-section="H-01"
            aria-label={d.nav.home}
          >
            <div className="hero-backdrop">
              <div className="home-hero-media" data-hero-media>
                {assets.heroVideo ? (
                  <HeroVideo asset={assets.heroVideo} locale={locale} />
                ) : (
                  <ResponsiveImage asset={assets.hero} locale={locale} />
                )}
              </div>
            </div>
            <Container>
              <div className="hero-copy">
                <p className="eyebrow" data-hero-detail>
                  {d.hero.eyebrow}
                </p>
                <h1 className="hero-title">
                  {t.hero.lines.map((line) => (
                    <span className="home-text-mask" key={line}>
                      <span data-hero-line>{line}</span>
                    </span>
                  ))}
                </h1>
                <p className="lead" data-hero-detail>
                  {d.hero.description}
                </p>
                <div className="home-hero-actions" data-hero-detail>
                  <Button href={route(locale, 'projects')}>
                    {d.hero.cta}
                    <ArrowUpRight size={18} aria-hidden="true" />
                  </Button>
                  <Button variant="outline" href={route(locale, 'contact')}>
                    {d.ui.contactUs}
                  </Button>
                </div>
                <p className="caption hero-credit" data-hero-detail>
                  {d.hero.media}
                </p>
              </div>
              <a
                className="home-scroll-cue"
                href="#home-introduction"
                data-hero-detail
              >
                <span>{t.hero.scroll}</span>
                <ArrowDown size={18} aria-hidden="true" />
              </a>
            </Container>
          </section>
        </div>

        <Section
          id="home-introduction"
          className="home-introduction"
          data-home-section="H-02"
          aria-label={t.introduction.eyebrow}
        >
          <Container>
            <div className="home-editorial-grid">
              <div className="home-intro-copy">
                <p className="eyebrow" data-home-reveal>
                  {t.introduction.eyebrow}
                </p>
                <h2 className="section-heading home-masked-heading">
                  <span className="home-text-mask">
                    <span data-mask-line>{t.introduction.title}</span>
                  </span>
                </h2>
                <p className="lead" data-home-reveal>
                  {t.introduction.body}
                </p>
                <div data-home-reveal>
                  <TextLink href={route(locale, 'about')}>
                    {d.nav.about}
                  </TextLink>
                </div>
              </div>
              <figure className="home-editorial-figure">
                <div className="home-media-clip" data-editorial-reveal>
                  <ResponsiveImage
                    asset={assets.residenceTerrace}
                    locale={locale}
                    sizes="(min-width: 1200px) 45vw, 100vw"
                  />
                </div>
                <figcaption className="caption">
                  {assets.residenceTerrace.alt[locale]}
                </figcaption>
              </figure>
            </div>
            <span className="home-intro-rule" aria-hidden="true" />
          </Container>
        </Section>

        <Section
          className="home-highlights"
          data-home-section="H-03"
          aria-label={t.highlights.eyebrow}
        >
          <Container>
            <div data-home-reveal>
              <SectionHeading
                {...t.highlights}
                description={t.highlights.body}
              />
            </div>
            <dl className="home-highlight-grid">
              {t.highlights.items.map((item) => (
                <div key={item.title} data-home-reveal>
                  <dt>{item.title}</dt>
                  <dd>{item.body}</dd>
                </div>
              ))}
            </dl>
          </Container>
        </Section>

        <Section
          className="home-expertise"
          data-home-section="H-04"
          aria-label={t.expertise.eyebrow}
        >
          <Container>
            <div data-home-reveal>
              <SectionHeading {...t.expertise} description={t.expertise.body} />
            </div>
            <div className="home-expertise-list">
              {expertiseScenes.map((scene, index) => (
                <article
                  className="home-expertise-scene"
                  key={scene.title}
                  data-expertise-scene
                >
                  <figure>
                    <div className="home-media-clip" data-expertise-media>
                      <ResponsiveImage
                        asset={scene.image}
                        locale={locale}
                        sizes="(min-width: 1200px) 55vw, 100vw"
                      />
                    </div>
                    <figcaption className="caption">
                      {scene.image.alt[locale]}
                    </figcaption>
                  </figure>
                  <div className="home-expertise-copy" data-expertise-copy>
                    <p className="eyebrow" aria-hidden="true">
                      {String(index + 1).padStart(2, '0')} /{' '}
                      {String(expertiseScenes.length).padStart(2, '0')}
                    </p>
                    <h3>
                      <span className="home-text-mask">
                        <span data-expertise-title>{scene.title}</span>
                      </span>
                    </h3>
                    <p>{scene.body}</p>
                  </div>
                </article>
              ))}
            </div>
            <TextLink href={route(locale, 'expertise')}>
              {d.nav.expertise}
            </TextLink>
          </Container>
        </Section>

        <Section
          className="home-projects"
          data-home-section="H-05"
          aria-label={
            isDocumentedSelection ? d.nav.projects : t.projects.eyebrow
          }
        >
          <Container>
            <div className="home-projects-heading" data-home-reveal>
              <SectionHeading
                eyebrow={
                  isDocumentedSelection ? d.nav.projects : t.projects.eyebrow
                }
                title={
                  isDraftSelection
                    ? t.projects.draftTitle
                    : isDocumentedSelection
                      ? d.supporting.projects.title
                      : selection.length
                        ? t.projects.title
                        : t.projects.pendingTitle
                }
                description={
                  isDraftSelection
                    ? t.projects.draftBody
                    : isDocumentedSelection
                      ? d.supporting.projects.intro
                      : selection.length
                        ? t.projects.body
                        : t.projects.pendingBody
                }
              />
              <TextLink href={route(locale, 'projects')}>
                {t.projects.all}
              </TextLink>
            </div>
            <div className="home-project-stage" data-project-stage>
              {selection.length ? (
                <>
                  <nav
                    className="home-project-progress"
                    aria-label={t.projects.progress}
                  >
                    <ol>
                      {selection.map((project, index) => (
                        <li key={project.slug}>
                          <a
                            href={`#home-project-${project.slug}`}
                            data-project-jump={index}
                            aria-label={`${d.ui.viewProject}: ${project.translations[locale].title}`}
                          >
                            <span aria-hidden="true">
                              {String(index + 1).padStart(2, '0')}
                            </span>
                          </a>
                        </li>
                      ))}
                    </ol>
                    <div className="home-project-track" aria-hidden="true">
                      <span data-project-fill />
                    </div>
                    <span className="caption" aria-hidden="true">
                      {String(selection.length).padStart(2, '0')}
                    </span>
                  </nav>
                  <div className="home-project-scenes">
                    {selection.map((project, index) => (
                      <article
                        key={project.slug}
                        id={`home-project-${project.slug}`}
                        className="home-project-scene"
                        data-project-scene
                      >
                        <figure className="home-project-figure">
                          <ResponsiveImage
                            asset={
                              project.status === 'draft'
                                ? illustrations[index % illustrations.length]
                                : project.cover
                            }
                            locale={locale}
                            sizes="(min-width: 1200px) 65vw, 100vw"
                          />
                          {project.status === 'draft' && (
                            <figcaption className="caption">
                              {d.supporting.common.development}
                            </figcaption>
                          )}
                        </figure>
                        <div className="home-project-copy" data-project-copy>
                          <p className="eyebrow" aria-hidden="true">
                            {String(index + 1).padStart(2, '0')} /{' '}
                            {String(selection.length).padStart(2, '0')}
                          </p>
                          {project.status === 'draft' && (
                            <span className="draft">{d.draft}</span>
                          )}
                          <h3>
                            <span className="home-text-mask">
                              <span data-project-title>
                                {project.translations[locale].title}
                              </span>
                            </span>
                          </h3>
                          {project.status === 'verified' && (
                            <p className="caption">
                              {[
                                project.category
                                  ? d.projectCategories[project.category]
                                  : null,
                                project.location,
                              ]
                                .filter(Boolean)
                                .join(' · ')}
                            </p>
                          )}
                          <p className="home-project-description">
                            {project.translations[locale].description}
                          </p>
                          <TextLink
                            href={route(locale, `projects/${project.slug}`)}
                          >
                            {d.ui.viewProject}
                          </TextLink>
                        </div>
                      </article>
                    ))}
                  </div>
                </>
              ) : (
                <article className="home-project-scene">
                  <figure className="home-project-figure">
                    <ResponsiveImage
                      asset={assets.factoryInterior}
                      locale={locale}
                      sizes="(min-width: 1200px) 65vw, 100vw"
                    />
                    <figcaption className="caption">
                      {assets.factoryInterior.alt[locale]}
                    </figcaption>
                  </figure>
                  <div className="home-project-copy">
                    <h3>{d.supporting.common.pending}</h3>
                    <p className="lead">{d.supporting.projects.empty}</p>
                  </div>
                </article>
              )}
            </div>
          </Container>
        </Section>

        <Section
          className="home-approach"
          data-home-section="H-06"
          aria-label={t.approach.eyebrow}
        >
          <Container>
            <div className="home-approach-heading" data-home-reveal>
              <SectionHeading
                {...t.approach}
                description={
                  approvedProcess.length
                    ? t.approach.approvedBody
                    : approachSteps.length
                      ? t.approach.body
                      : t.approach.pendingBody
                }
              />
              {isDevelopment && !approvedProcess.length && (
                <span className="draft">{d.draft}</span>
              )}
            </div>
            {!!approachSteps.length && (
              <div className="home-approach-layout">
                <figure>
                  <div className="home-media-clip" data-editorial-reveal>
                    <ResponsiveImage
                      asset={assets.constructionFrame}
                      locale={locale}
                      sizes="(min-width: 1200px) 40vw, 100vw"
                    />
                  </div>
                  <figcaption className="caption">
                    {assets.constructionFrame.alt[locale]}
                  </figcaption>
                </figure>
                <ol className="home-approach-steps">
                  {approachSteps.map((step, index) => (
                    <li key={step.title} data-home-reveal>
                      <span className="home-step-number" aria-hidden="true">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <div>
                        <h3>{step.title}</h3>
                        <p>{step.body}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            )}
          </Container>
        </Section>

        <Section
          className="home-credentials"
          data-home-section="H-07"
          aria-label={t.credentials.eyebrow}
        >
          <Container>
            <div className="home-credentials-grid">
              <div data-home-reveal>
                <SectionHeading
                  {...t.credentials}
                  description={t.credentials.body}
                />
              </div>
              <ul className="home-credential-list">
                {t.credentials.items.map((item) => (
                  <li key={item.title} data-home-reveal>
                    <FileText size={24} strokeWidth={1.25} aria-hidden="true" />
                    <div>
                      <h3>{item.title}</h3>
                      <p>{item.body}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </Container>
        </Section>

        <Section
          className="home-contact"
          data-home-section="H-08"
          aria-label={t.contact.eyebrow}
        >
          <Container>
            <div className="home-contact-inner" data-contact-reveal>
              <SectionHeading {...t.contact} description={t.contact.body} />
              <Button variant="outline" href={route(locale, 'contact')}>
                {t.contact.action}
                <ArrowUpRight size={20} aria-hidden="true" />
              </Button>
            </div>
          </Container>
        </Section>
      </HomeExperience>
      {process.env.NODE_ENV === 'development' && (
        <DesignPreview locale={locale} />
      )}
    </>
  );
}
