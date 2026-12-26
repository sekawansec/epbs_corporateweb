'use client';
import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { Menu, X, Phone, MessageCircle } from 'lucide-react';
import { Container } from './container';
import { LanguageNav } from './language-nav';
import { Button } from '@/components/ui/button';
import { route, type PagePath } from '@/lib/routes';
import type { Locale } from '@/types/locale';
import type { Dictionary } from '@/i18n/get-dictionary';
import { useDialogScrollLock } from '@/lib/use-dialog-scroll-lock';
type Labels = {
  nav: Dictionary['nav'];
  navigation: string;
  language: string;
  open: string;
  close: string;
  contactUs: string;
  telephone: string;
  whatsapp: string;
  telephoneFallback: string;
  whatsappFallback: string;
};
const pages = [
  '',
  'about',
  'expertise',
  'projects',
] as const satisfies readonly PagePath[];
export function HeaderNavigation({
  locale,
  labels,
  logo,
  contacts,
}: {
  locale: Locale;
  labels: Labels;
  logo: React.ReactNode;
  contacts: { telephone: string | null; whatsapp: string | null };
}) {
  const pathname = usePathname();
  const home = pathname === route(locale);
  const header = useRef<HTMLElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const desktopNav = useRef<HTMLElement>(null);
  useDialogScrollLock(open);
  useEffect(() => {
    const update = () => {
      const hero = home
        ? document.querySelector<HTMLElement>('.home-hero')
        : null;
      const introduction = home
        ? document.querySelector<HTMLElement>('.home-introduction')
        : null;
      const headerHeight = header.current?.offsetHeight ?? 88;
      // The pinned/scaled hero's bottom no longer marks the handoff. Use the
      // following section's natural position, with one header of lead-in so
      // the navbar changes tone before the hero reveals the light surface.
      setScrolled(
        introduction
          ? window.scrollY > 0 &&
              introduction.getBoundingClientRect().top <=
                window.innerHeight + headerHeight
          : hero
            ? hero.getBoundingClientRect().bottom <= headerHeight
            : window.scrollY > 32,
      );
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update, { passive: true });
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [home]);
  useEffect(() => {
    const desktop = matchMedia('(min-width: 1200px)');
    const close = () => {
      if (desktop.matches) dialog.current?.close();
    };
    desktop.addEventListener('change', close);
    return () => desktop.removeEventListener('change', close);
  }, []);
  const contactPage = route(locale, 'contact');
  function links() {
    return pages.map((page) => {
      const href = route(locale, page);
      const active =
        page === ''
          ? pathname === href
          : pathname === href || pathname.startsWith(href);
      return (
        <a key={page} href={href} aria-current={active ? 'page' : undefined}>
          {labels.nav[page === '' ? 'home' : page]}
        </a>
      );
    });
  }
  function contactIcons(mobile = false) {
    return (
      <>
        {contacts.telephone && (
          <a
            className={mobile ? 'mobile-contact-link' : 'icon-button'}
            href={contacts.telephone}
            aria-label={labels.telephone}
            title={labels.telephone}
          >
            <Phone size={20} strokeWidth={1.5} aria-hidden="true" />
            {mobile && <span>{labels.telephone}</span>}
          </a>
        )}
        {contacts.whatsapp && (
          <a
            className={mobile ? 'mobile-contact-link' : 'icon-button'}
            href={contacts.whatsapp}
            aria-label={labels.whatsapp}
            title={labels.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="whatsapp-glyph" aria-hidden="true">
              <MessageCircle size={22} strokeWidth={1.5} />
              <Phone className="whatsapp-phone" size={10} strokeWidth={1.7} />
            </span>
            {mobile && <span>{labels.whatsapp}</span>}
          </a>
        )}
      </>
    );
  }
  return (
    <header
      ref={header}
      className={`site-header ${home ? 'site-header--hero' : ''} ${scrolled ? 'is-scrolled' : ''}`}
    >
      <Container className="header-inner">
        <a
          className="brand"
          href={route(locale)}
          aria-label={`EPBS — ${labels.nav.home}`}
        >
          {logo}
        </a>
        <nav
          ref={desktopNav}
          className="desktop-nav"
          aria-label={labels.navigation}
        >
          {links()}
        </nav>
        <div className="header-actions">
          <div className="header-contact-actions">
            <Button
              variant="outline"
              className="header-contact-button"
              href={contactPage}
              aria-current={pathname === contactPage ? 'page' : undefined}
            >
              {labels.contactUs}
            </Button>
            {contactIcons()}
          </div>
          <LanguageNav locale={locale} label={labels.language} />
          <button
            ref={trigger}
            type="button"
            className="icon-button menu-trigger"
            aria-label={labels.open}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => {
              dialog.current?.showModal();
              setOpen(true);
            }}
          >
            <Menu aria-hidden="true" />
          </button>
        </div>
      </Container>
      <dialog
        ref={dialog}
        id="mobile-menu"
        className="mobile-menu"
        aria-label={labels.navigation}
        onClose={() => {
          setOpen(false);
          if (matchMedia('(min-width: 1200px)').matches)
            desktopNav.current
              ?.querySelector<HTMLAnchorElement>('a[aria-current], a')
              ?.focus();
          else trigger.current?.focus();
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
      >
        <div className="mobile-menu-panel">
          <div className="mobile-menu-top">
            <span className="eyebrow">EPBS</span>
            <button
              className="icon-button"
              type="button"
              aria-label={labels.close}
              onClick={() => dialog.current?.close()}
            >
              <X aria-hidden="true" />
            </button>
          </div>
          <nav className="mobile-nav" aria-label={labels.navigation}>
            {links()}
            <a
              href={contactPage}
              aria-current={pathname === contactPage ? 'page' : undefined}
            >
              {labels.contactUs}
            </a>
          </nav>
          <div className="mobile-contact-actions">{contactIcons(true)}</div>
          <LanguageNav locale={locale} label={labels.language} />
        </div>
      </dialog>
    </header>
  );
}
