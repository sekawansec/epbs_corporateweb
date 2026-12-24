import { SupportingPage } from '@/components/layout/supporting-page';
import { services, type Service } from '@/content/services';
import { projects } from '@/content/projects';
import { Breadcrumb } from '@/components/ui/breadcrumb';
import { TextLink } from '@/components/ui/text-link';
import { Container } from '@/components/layout/container';
import { ContactCta } from '@/components/layout/contact-cta';
import { EditorialImage } from '@/components/media/editorial-image';
import { Gallery } from '@/components/media/gallery';
import { getDictionary } from '@/i18n/get-dictionary';
import { preloadCriticalImage } from '@/lib/preload';
import { route } from '@/lib/routes';
import type { Locale } from '@/types/locale';
import '@/styles/editorial.css';
import './expertise.css';

export function CapabilityDetail({
  service,
  locale,
}: {
  service: Service;
  locale: Locale;
}) {
  const d = getDictionary(locale);
  const t = d.supporting.expertise;
  const title = service.title[locale];
  const capabilityIndex = String(
    services
      .filter((entry) => entry.status === 'verified')
      .findIndex((entry) => entry.id === service.id) + 1,
  ).padStart(2, '0');
  const description = service.description?.[locale];
  const scope = service.scope?.[locale];
  const hero = { ...service.cover, priority: 'critical' } as const;
  const sizes = '(min-width: 1440px) 1280px, 100vw';
  preloadCriticalImage(hero, sizes);
  const relatedServices = services.filter(
    (entry) => entry.status === 'verified' && entry.id !== service.id,
  );
  const relatedProjects = projects.filter(
    (entry) => entry.status === 'verified' && entry.category === service.id,
  );

  return (
    <SupportingPage
      profile="capability"
      className="editorial-page capability-detail"
      key={service.id}
    >
      <header className="detail-opening">
        <Container>
          <Breadcrumb
            label={d.ui.breadcrumb}
            items={[
              { label: d.nav.home, href: route(locale) },
              { label: d.nav.expertise, href: route(locale, 'expertise') },
              { label: title },
            ]}
          />
          <div className="capability-detail-meta">
            <span>
              {capabilityIndex} / {t.capabilities}
            </span>
            <span>{d.nav.expertise}</span>
          </div>
          <h1>
            <span className="expertise-text-mask">
              <span>{title}</span>
            </span>
          </h1>
          {service.status === 'draft' && <p className="caption">{d.draft}</p>}
          <EditorialImage asset={hero} locale={locale} sizes={sizes} />
        </Container>
      </header>

      {(description || !!scope?.length) && (
        <section className="section detail-content">
          <Container className="detail-columns">
            {description && (
              <div>
                <h2>{t.overview}</h2>
                <p className="editorial-lead">{description}</p>
              </div>
            )}
            {!!scope?.length && (
              <div className="detail-facts">
                <h2>{t.scope}</h2>
                <ol className="numbered-scope" role="list">
                  {scope.map((item, index) => (
                    <li key={item}>
                      <span className="caption" aria-hidden="true">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      {item}
                    </li>
                  ))}
                </ol>
              </div>
            )}
          </Container>
        </section>
      )}
      {!!service.gallery?.length && (
        <section className="section detail-content">
          <Container>
            <h2>{d.ui.gallery}</h2>
            <Gallery
              animatePreview
              images={service.gallery}
              locale={locale}
              labels={d.ui}
            />
          </Container>
        </section>
      )}
      {(relatedProjects.length > 0 || relatedServices.length > 0) && (
        <section className="section detail-related">
          <Container className="detail-columns">
            {!!relatedProjects.length && (
              <div>
                <h2>{t.related}</h2>
                <ul className="detail-links" role="list">
                  {relatedProjects.map(({ slug, translations }) => (
                    <li key={slug}>
                      <TextLink href={route(locale, `projects/${slug}`)}>
                        {translations[locale].title}
                      </TextLink>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {!!relatedServices.length && (
              <div>
                <h2>{t.relatedCapabilities}</h2>
                <ul className="detail-links" role="list">
                  {relatedServices.map((entry) => (
                    <li key={entry.id}>
                      <TextLink href={route(locale, `expertise/${entry.id}`)}>
                        {entry.title[locale]}
                      </TextLink>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </Container>
        </section>
      )}
      <ContactCta locale={locale} code="E-07" />
    </SupportingPage>
  );
}
