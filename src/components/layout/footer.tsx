import { company } from '@/content/company';
import { getDictionary } from '@/i18n/get-dictionary';
import { getContactDetails } from '@/features/contact/contact-details';
import { route } from '@/lib/routes';
import { Container } from './container';
import { LanguageNav } from './language-nav';
import { ArrowUpRight, Instagram, Mail, MapPin, Phone } from 'lucide-react';
import type { Locale } from '@/types/locale';
export function Footer({ locale }: { locale: Locale }) {
  const d = getDictionary(locale);
  const contact = getContactDetails(locale);
  return (
    <footer className="site-footer">
      <Container>
        <div className="footer-grid">
          <div className="footer-identity">
            <a
              href={route(locale)}
              className="footer-wordmark"
              aria-label={`EPBS — ${d.nav.home}`}
            >
              EPBS
            </a>
            <p>{company.name}</p>
            <p className="footer-intro">{d.footer.intro}</p>
          </div>
          <nav aria-label={d.navigation} className="footer-nav">
            <p className="eyebrow">{d.footer.explore}</p>
            {(
              ['home', 'about', 'expertise', 'projects', 'contact'] as const
            ).map((key) => (
              <a key={key} href={route(locale, key === 'home' ? '' : key)}>
                {d.nav[key]}
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            ))}
          </nav>
          <div className="footer-connect">
            <p className="eyebrow">{d.nav.contact}</p>
            <div className="footer-contact-list">
              {contact.email && (
                <a className="footer-contact-item" href={contact.email.href}>
                  <Mail size={17} aria-hidden="true" />
                  <span>{contact.email.text}</span>
                </a>
              )}
              {contact.telephone && (
                <a
                  className="footer-contact-item"
                  href={contact.telephone.href}
                >
                  <Phone size={17} aria-hidden="true" />
                  <span>{contact.telephone.text}</span>
                </a>
              )}
              {contact.address && (
                <p className="footer-contact-item footer-address">
                  <MapPin size={17} aria-hidden="true" />
                  <span>{contact.address}</span>
                </p>
              )}
              {contact.instagram ? (
                <a
                  href={contact.instagram}
                  rel="noopener noreferrer"
                  target="_blank"
                  className="social-link"
                >
                  <Instagram size={18} aria-hidden="true" />
                  {d.footer.instagram}
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              ) : (
                <p className="caption">{d.footer.instagramPending}</p>
              )}
            </div>
            <LanguageNav locale={locale} label={d.language} />
          </div>
        </div>
        <div className="footer-bottom">
          <p>
            © {new Date().getUTCFullYear()} {company.name}
          </p>
          <p>{d.footer.rights}</p>
        </div>
      </Container>
    </footer>
  );
}
