import { SupportingPage } from '@/components/layout/supporting-page';
import { ScrollShowcase } from '@/components/layout/scroll-showcase';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { assets } from '@/assets/manifest';
import { company } from '@/content/company';
import { services } from '@/content/services';
import { Container } from '@/components/layout/container';
import { HeroMeta } from '@/components/layout/hero-meta';
import { ContactCta } from '@/components/layout/contact-cta';
import { EditorialImage } from '@/components/media/editorial-image';
import { Breadcrumb } from '@/components/ui/breadcrumb';
import { SectionHeading } from '@/components/ui/section-heading';
import { TextLink } from '@/components/ui/text-link';
import { getDictionary } from '@/i18n/get-dictionary';
import { preloadCriticalImage } from '@/lib/preload';
import { route } from '@/lib/routes';
import type { Locale } from '@/types/locale';
import '@/styles/editorial.css';
import './expertise.css';

export function ExpertisePage({ locale }: { locale: Locale }) {
  const d = getDictionary(locale);
  const t = d.supporting.expertise;
  const hero = { ...assets.factoryInterior, priority: 'critical' } as const;
  const heroSizes = '100vw';
  preloadCriticalImage(hero, heroSizes);
  const visible = services.filter((service) => service.status === 'verified');
  const process = company.workProcess.filter(
    (step) => step.status === 'verified',
  );

  return (
    <SupportingPage
      profile="expertise"
      className="editorial-page expertise-page"
    >
      <section className="expertise-opening">
        <Container>
          <Breadcrumb
            label={d.ui.breadcrumb}
            items={[
              { label: d.nav.home, href: route(locale) },
              { label: d.nav.expertise },
            ]}
          />
          <HeroMeta number="02" label={d.nav.expertise} />
        </Container>
        <div className="expertise-hero-composition">
          <EditorialImage asset={hero} locale={locale} sizes={heroSizes} />
          <Container className="expertise-hero-title">
            <p className="eyebrow">{t.capabilities}</p>
            <h1 className="support-hero-heading">
              <span className="expertise-text-mask">
                <span>{t.title}</span>
              </span>
            </h1>
          </Container>
        </div>
        <Container className="expertise-hero-foot">
          <span className="expertise-hero-index" aria-hidden="true">
            01 / {String(visible.length).padStart(2, '0')}
          </span>
          <p className="editorial-lead">{t.intro}</p>
          <a className="editorial-jump" href="#capabilities">
            {t.capabilities}
            <ArrowDown size={18} aria-hidden="true" />
          </a>
          <span className="expertise-rule" aria-hidden="true" />
        </Container>
      </section>

      <section className="section expertise-introduction">
        <Container>
          <div className="expertise-intro-meta">
            <span className="eyebrow">02 / {t.capabilities}</span>
            <span
              className="expertise-count"
              aria-label={t.capabilities + ': ' + visible.length}
            >
              {String(visible.length).padStart(2, '0')}
            </span>
          </div>
          <div className="expertise-intro-layout">
            <h2>
              <span className="expertise-text-mask">
                <span>{t.capabilities}</span>
              </span>
            </h2>
            <p className="editorial-lead">{t.introductionBody}</p>
          </div>
          <span className="expertise-rule" aria-hidden="true" />
        </Container>
      </section>

      <section className="section expertise-catalogue" id="capabilities">
        <Container>
          <div className="expertise-catalogue-intro">
            <span className="eyebrow">03 / {t.capabilities}</span>
            <span>{String(visible.length).padStart(2, '0')}</span>
          </div>
          <ScrollShowcase
            kind="capabilities"
            locale={locale}
            label={t.capabilities}
            action={t.viewCapability}
            items={visible.map((service, index) => ({
              number: String(index + 1).padStart(2, '0'),
              title: service.title[locale],
              description: service.description?.[locale] ?? '',
              image: service.cover,
              detail: route(locale, `expertise/${service.id}`),
            }))}
          />
        </Container>
      </section>

      <section className="section expertise-scope">
        <Container>
          <div className="expertise-scope-heading">
            <span className="eyebrow">04 / {t.scope}</span>
            <h2>
              <span className="expertise-text-mask">
                <span>{t.scope}</span>
              </span>
            </h2>
          </div>
          <ol role="list">
            {visible.map((service, index) => (
              <li key={service.id}>
                <span className="expertise-scope-index" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3>
                    <span className="expertise-text-mask">
                      <span>{service.title[locale]}</span>
                    </span>
                  </h3>
                  {!!service.scope?.[locale]?.length && (
                    <ul>
                      {service.scope[locale].map((activity) => (
                        <li key={activity}>{activity}</li>
                      ))}
                    </ul>
                  )}
                </div>
                <TextLink href={route(locale, `expertise/${service.id}`)}>
                  {t.viewCapability}
                </TextLink>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {!!process.length && (
        <section className="section expertise-process" data-page-section="E-06">
          <Container>
            <div data-page-reveal>
              <SectionHeading title={t.process} />
            </div>
            <ol role="list">
              {process.map((step, index) => (
                <li key={step.title.en} data-page-reveal>
                  <span className="caption" aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3>{step.title[locale]}</h3>
                  <p>{step.description[locale]}</p>
                </li>
              ))}
            </ol>
          </Container>
        </section>
      )}

      <div className="expertise-portfolio">
        <Container>
          <a href={route(locale, 'projects')}>
            {d.supporting.common.viewAll}
            <ArrowUpRight size={22} aria-hidden="true" />
          </a>
        </Container>
      </div>
      <ContactCta locale={locale} code="E-07" />
    </SupportingPage>
  );
}
