import {
  Phone,
  MessageCircle,
  Mail,
  MapPin,
  Instagram,
  ArrowUpRight,
} from 'lucide-react';
import { assets } from '@/assets/manifest';
import { SupportingPage } from '@/components/layout/supporting-page';
import { PageHero } from '@/components/layout/page-hero';
import { PageSection } from '@/components/layout/page-section';
import { ContentPending } from '@/components/ui/content-pending';
import { TextLink } from '@/components/ui/text-link';
import { getDictionary } from '@/i18n/get-dictionary';
import { isDevelopment } from '@/lib/content-visibility';
import { getContactDetails } from './contact-details';
import type { Locale } from '@/types/locale';
export function ContactPage({ locale }: { locale: Locale }) {
  const d = getDictionary(locale),
    t = d.supporting.contact;
  const info = getContactDetails(locale);
  const methods = [
    {
      key: 'telephone',
      label: t.telephone,
      icon: Phone,
      value: info.telephone,
    },
    {
      key: 'whatsapp',
      label: t.whatsapp,
      icon: MessageCircle,
      value: info.whatsapp,
    },
    { key: 'email', label: t.email, icon: Mail, value: info.email },
  ];
  return (
    <SupportingPage profile="contact">
      <PageHero
        locale={locale}
        title={t.title}
        description={
          methods.some((method) => method.value) ? t.intro : t.pending
        }
        eyebrow={d.nav.contact}
        image={assets.commercialMayong}
        code="C-01"
        metaNumber="04"
      />
      <PageSection title={t.methods} code="C-02">
        <div className="support-contact-methods">
          {methods.map(({ key, label, icon: Icon, value }) =>
            value ? (
              <article key={key} data-page-reveal>
                <Icon size={24} strokeWidth={1.5} aria-hidden="true" />
                <div>
                  <h3>{label}</h3>
                  <a
                    href={value.href}
                    target={key === 'whatsapp' ? '_blank' : undefined}
                    rel={key === 'whatsapp' ? 'noopener noreferrer' : undefined}
                  >
                    {value.text}
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                </div>
              </article>
            ) : isDevelopment ? (
              <article key={key}>
                <Icon size={24} strokeWidth={1.5} aria-hidden="true" />
                <div>
                  <h3>{label}</h3>
                  <p className="caption">{t.developmentPending}</p>
                </div>
              </article>
            ) : null,
          )}
        </div>
        {!methods.some((method) => method.value) && (
          <ContentPending body={t.pending} />
        )}
      </PageSection>
      {(info.address || isDevelopment) && (
        <PageSection title={t.office} code="C-03">
          {info.address ? (
            <address className="support-address">
              <MapPin size={24} aria-hidden="true" />
              <span>{info.address}</span>
            </address>
          ) : (
            <ContentPending
              body={t.developmentPending}
              label={d.supporting.common.development}
            />
          )}
        </PageSection>
      )}
      {(info.directions || isDevelopment) && (
        <PageSection title={t.location} code="C-04">
          {info.directions ? (
            <TextLink
              href={info.directions}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t.directions}
            </TextLink>
          ) : (
            <ContentPending
              body={t.developmentPending}
              label={d.supporting.common.development}
            />
          )}
        </PageSection>
      )}
      {(info.instagram || isDevelopment) && (
        <PageSection title={t.social} code="C-05">
          {info.instagram ? (
            <a
              className="support-social"
              href={info.instagram}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Instagram aria-hidden="true" />
              <span>{t.instagram}</span>
              <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          ) : (
            <ContentPending
              body={t.developmentPending}
              label={d.supporting.common.development}
            />
          )}
        </PageSection>
      )}
    </SupportingPage>
  );
}
