import {
  Phone,
  Mail,
  MapPin,
  Map,
  Instagram,
  ArrowUpRight,
} from 'lucide-react';
import { assets } from '@/assets/manifest';
import { company } from '@/content/company';
import { SupportingPage } from '@/components/layout/supporting-page';
import { PageHero } from '@/components/layout/page-hero';
import { PageSection } from '@/components/layout/page-section';
import { ResponsiveImage } from '@/components/media/responsive-image';
import { ContentPending } from '@/components/ui/content-pending';
import { Button } from '@/components/ui/button';
import { getDictionary } from '@/i18n/get-dictionary';
import { getContactDetails } from './contact-details';
import type { Locale } from '@/types/locale';
import './contact.css';

export function ContactPage({ locale }: { locale: Locale }) {
  const d = getDictionary(locale),
    t = d.supporting.contact;
  const info = getContactDetails(locale);
  const methods = [
    {
      key: 'telephone',
      label: t.telephone,
      description: t.telephoneBody,
      action: t.call,
      icon: Phone,
      value: info.telephone,
    },
    {
      key: 'email',
      label: t.email,
      description: t.emailBody,
      action: t.sendEmail,
      icon: Mail,
      value: info.email,
    },
    {
      key: 'instagram',
      label: t.instagram,
      description: t.instagramBody,
      action: t.viewInstagram,
      icon: Instagram,
      value: info.instagram
        ? { href: info.instagram, text: info.instagram }
        : null,
    },
  ];
  return (
    <SupportingPage profile="contact" className="supporting-pages contact-page">
      <PageHero
        locale={locale}
        title={t.title}
        description={
          methods.some((method) => method.value) ? t.intro : t.pending
        }
        eyebrow={d.nav.contact}
        image={assets.buildingCourtyard}
        code="C-01"
        metaNumber="04"
      />
      <PageSection title={t.methods} code="C-02">
        <div className="support-contact-methods">
          {methods.map(
            ({ key, label, description, action, icon: Icon, value }) =>
              value ? (
                <article key={key} data-page-reveal>
                  <Icon size={24} strokeWidth={1.5} aria-hidden="true" />
                  <div>
                    <h3>{label}</h3>
                    <p>{description}</p>
                    <p className="contact-method-value">{value.text}</p>
                    <Button
                      href={value.href}
                      target={key === 'instagram' ? '_blank' : undefined}
                      rel={
                        key === 'instagram' ? 'noopener noreferrer' : undefined
                      }
                    >
                      {action}
                      <ArrowUpRight size={16} aria-hidden="true" />
                    </Button>
                  </div>
                </article>
              ) : null,
          )}
        </div>
        {!methods.some((method) => method.value) && (
          <ContentPending body={t.pending} />
        )}
      </PageSection>
      {info.address && (
        <PageSection title={t.location} code="C-03">
          <div className="contact-office-layout">
            <div className="contact-office-details" data-page-reveal>
              <h3>{t.office}</h3>
              <p className="contact-office-company">{company.name}</p>
              <address className="support-address">
                <MapPin size={24} aria-hidden="true" />
                <span>{info.address}</span>
              </address>
              {info.directions && (
                <div className="contact-map-access">
                  <Map size={24} strokeWidth={1.5} aria-hidden="true" />
                  <div>
                    <h3>{t.mapTitle}</h3>
                    <p>{t.mapBody}</p>
                    <Button
                      href={info.directions}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {t.directions}
                      <ArrowUpRight size={18} aria-hidden="true" />
                    </Button>
                  </div>
                </div>
              )}
            </div>
            <figure className="contact-office-photo" data-page-reveal>
              <div className="contact-office-image">
                <ResponsiveImage
                  asset={assets.commercialMayong}
                  locale={locale}
                  sizes="(min-width: 1440px) 640px, (min-width: 900px) 50vw, 100vw"
                />
              </div>
              <figcaption className="caption">{t.officePhoto}</figcaption>
            </figure>
          </div>
        </PageSection>
      )}
      <PageSection title={t.inquiryTitle} code="C-04">
        <ul className="contact-inquiries" role="list">
          {t.inquiries.map((inquiry) => (
            <li key={inquiry.title} data-page-reveal>
              <h3>{inquiry.title}</h3>
              <p>{inquiry.body}</p>
            </li>
          ))}
        </ul>
      </PageSection>
    </SupportingPage>
  );
}
