import { company } from '@/content/company';
import { site } from '@/config/site';
import { getDictionary } from '@/i18n/get-dictionary';
import { route } from '@/lib/routes';
import { Container } from './container';
import { LanguageNav } from './language-nav';
import { ArrowUpRight, Instagram } from 'lucide-react';
import type { Locale } from '@/types/locale';
export function Footer({ locale }: { locale: Locale }) {
  const d = getDictionary(locale);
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
            <p>{d.footer.contactPending}</p>
            {site.instagram ? (
              <a
                href={site.instagram}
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
