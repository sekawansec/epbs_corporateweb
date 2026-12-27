import { SupportingPage } from '@/components/layout/supporting-page';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { assets } from '@/assets/manifest';
import { company } from '@/content/company';
import { Container } from '@/components/layout/container';
import { HeroMeta } from '@/components/layout/hero-meta';
import { EditorialImage } from '@/components/media/editorial-image';
import { Button } from '@/components/ui/button';
import { Breadcrumb } from '@/components/ui/breadcrumb';
import { TextLink } from '@/components/ui/text-link';
import { preloadCriticalImage } from '@/lib/preload';
import { getDictionary } from '@/i18n/get-dictionary';
import { route } from '@/lib/routes';
import type { Locale } from '@/types/locale';
import '@/styles/editorial.css';
import './about.css';

export function AboutPage({ locale }: { locale: Locale }) {
  const d = getDictionary(locale);
  const t = d.supporting.about;
  const hero = { ...assets.clientFactory, priority: 'critical' } as const;
  const heroSizes = '100vw';
  preloadCriticalImage(hero, heroSizes);
  const history = company.history
    .filter((entry) => entry.status === 'verified')
    .sort((a, b) =>
      (a.date ?? a.year).localeCompare(b.date ?? b.year, 'en', {
        numeric: true,
      }),
    );
  const dateFormatter = new Intl.DateTimeFormat(locale, {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
  const credentials = company.credentials.filter(
    (entry) => entry.status === 'verified' && entry.public,
  );

  return (
    <SupportingPage profile="about" className="editorial-page about-page">
      <section className="about-opening">
        <Container>
          <Breadcrumb
            label={d.ui.breadcrumb}
            items={[
              { label: d.nav.home, href: route(locale) },
              { label: d.nav.about },
            ]}
          />
          <HeroMeta number="01" label={d.nav.about} />
          <div className="about-opening-copy">
            <p className="eyebrow">{t.identity}</p>
            <h1 className="support-hero-heading">
              <span className="about-text-mask">
                <span>{t.title}</span>
              </span>
            </h1>
            <div className="about-hero-subline">
              <p className="editorial-lead">{t.intro}</p>
              <a className="editorial-jump" href="#company-story">
                {t.story}
                <ArrowDown size={18} aria-hidden="true" />
              </a>
            </div>
            <span className="about-hero-rule" aria-hidden="true" />
          </div>
        </Container>
        <div className="about-hero-media">
          <EditorialImage asset={hero} locale={locale} sizes={heroSizes} />
          <span className="about-hero-image-index" aria-hidden="true">
            EPBS / 2018
          </span>
        </div>
      </section>

      <section className="section about-story" id="company-story">
        <Container>
          <div className="about-section-intro">
            <span className="about-section-index" aria-hidden="true">
              02
            </span>
            <p className="eyebrow">{t.identity}</p>
          </div>
          <div className="about-story-layout">
            <div className="about-story-media">
              <EditorialImage
                asset={assets.factoryFacadeDetail}
                locale={locale}
                sizes="(min-width: 1440px) 760px, (min-width: 900px) 56vw, 100vw"
              />
              <EditorialImage
                asset={assets.factoryCanopy}
                locale={locale}
                sizes="(min-width: 1440px) 310px, (min-width: 900px) 26vw, 60vw"
                className="about-story-detail"
              />
            </div>
            <div className="about-story-copy">
              <p className="eyebrow">{company.shortName}</p>
              <h2>
                <span className="about-text-mask">
                  <span>{company.name}</span>
                </span>
              </h2>
              <p>{t.overviewBody}</p>
              <dl>
                {company.establishedYear !== null && (
                  <div>
                    <dt>{t.established}</dt>
                    <dd>{company.establishedYear}</dd>
                  </div>
                )}
                <div>
                  <dt>{t.base}</dt>
                  <dd>{company.base[locale]}</dd>
                </div>
              </dl>
            </div>
          </div>
        </Container>
      </section>

      {!!history.length && (
        <section className="about-journey" id="company-journey">
          <Container>
            <div className="about-section-intro about-journey-heading">
              <span className="about-section-index" aria-hidden="true">
                03
              </span>
              <div>
                <p className="eyebrow">{t.journey}</p>
                <h2>
                  <span className="about-text-mask">
                    <span>{t.foundation}</span>
                  </span>
                </h2>
              </div>
              <span className="about-journey-rail" aria-hidden="true">
                <span />
              </span>
            </div>
          </Container>
          {history.map((entry, index) => (
            <article
              className={
                'about-chapter about-chapter--' +
                (index % 2 ? 'reverse' : 'first')
              }
              key={entry.date ?? entry.title.en}
            >
              <Container>
                <div className="about-chapter-meta">
                  <span className="about-chapter-count">
                    {String(index + 1).padStart(2, '0')} /{' '}
                    {String(history.length).padStart(2, '0')}
                  </span>
                  {entry.date && (
                    <time dateTime={entry.date}>
                      {dateFormatter.format(new Date(entry.date))}
                    </time>
                  )}
                  <span>{company.shortName}</span>
                </div>
                <div className="about-chapter-layout">
                  <div className="about-chapter-media">
                    <EditorialImage
                      asset={
                        entry.image ??
                        (index % 2
                          ? assets.clientResidence
                          : assets.constructionFrame)
                      }
                      locale={locale}
                      sizes={
                        index % 2
                          ? '(min-width: 1440px) 630px, (min-width: 900px) 50vw, 100vw'
                          : '(min-width: 1440px) 900px, (min-width: 900px) 70vw, 100vw'
                      }
                    />
                  </div>
                  <div className="about-chapter-copy">
                    <span className="about-chapter-year" aria-hidden="true">
                      {entry.year}
                    </span>
                    <p className="eyebrow">
                      {t.journey} / {String(index + 1).padStart(2, '0')}
                    </p>
                    <h3>
                      <span className="about-text-mask">
                        <span>{entry.title[locale]}</span>
                      </span>
                    </h3>
                    <p>{entry.description[locale]}</p>
                    <span className="about-chapter-rule" aria-hidden="true" />
                  </div>
                </div>
              </Container>
            </article>
          ))}
          <Container>
            <div className="about-record">
              <span className="about-section-index" aria-hidden="true">
                04
              </span>
              <div>
                <h2>
                  <span className="about-text-mask">
                    <span>{t.experience}</span>
                  </span>
                </h2>
                <p>{t.experienceBody}</p>
              </div>
              <TextLink href={route(locale, 'projects')}>
                {d.supporting.common.viewAll}
              </TextLink>
              {!!credentials.length && (
                <ul>
                  {credentials.map((entry) => (
                    <li key={entry.title.en}>
                      {entry.title[locale]}
                      {entry.issuer && ' - ' + entry.issuer}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </Container>
        </section>
      )}

      <section className="section about-field">
        <Container>
          <div className="about-section-intro">
            <span className="about-section-index" aria-hidden="true">
              05
            </span>
            <p className="eyebrow">{t.field}</p>
          </div>
          <div className="about-field-layout">
            <div>
              <h2>
                <span className="about-text-mask">
                  <span>{t.field}</span>
                </span>
              </h2>
              <p>{t.fieldBody}</p>
            </div>
            <EditorialImage
              asset={assets.siteActivity}
              locale={locale}
              sizes="(min-width: 1440px) 900px, (min-width: 900px) 68vw, 100vw"
            />
          </div>
        </Container>
      </section>

      <section className="about-closing">
        <Container className="about-closing-layout">
          <div>
            <p className="eyebrow">{company.shortName} / 06</p>
            <h2>
              <span className="about-text-mask">
                <span>{t.closing}</span>
              </span>
            </h2>
            <span className="about-closing-rule" aria-hidden="true" />
            <Button href={route(locale, 'expertise')} variant="outline">
              {t.exploreExpertise}
              <ArrowUpRight size={18} aria-hidden="true" />
            </Button>
            <TextLink href={route(locale, 'projects')}>
              {d.supporting.common.viewAll}
            </TextLink>
          </div>
          <EditorialImage
            asset={assets.factorySideCourtyard}
            locale={locale}
            sizes="(min-width: 1440px) 650px, (min-width: 900px) 48vw, 100vw"
          />
        </Container>
      </section>
    </SupportingPage>
  );
}
