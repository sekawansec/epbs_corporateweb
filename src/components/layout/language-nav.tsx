'use client';
import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { Check, ChevronDown } from 'lucide-react';
import { locales, localeLabels, localeShortLabels } from '@/i18n/config';
import { switchLocale } from '@/lib/routes';
import { rememberExplicitLocale } from '@/i18n/locale-preference';
import type { Locale } from '@/types/locale';
// Native details/summary provides a usable disclosure even before hydration.
// The options are navigation links, not application menu commands.
export function LanguageNav({
  locale,
  label,
}: {
  locale: Locale;
  label: string;
}) {
  const pathname = usePathname();
  const [suffix, setSuffix] = useState('');
  const details = useRef<HTMLDetailsElement>(null);
  const trigger = useRef<HTMLElement>(null);
  useEffect(() => {
    const update = () =>
      setSuffix(window.location.search + window.location.hash);
    update();
    window.addEventListener('popstate', update);
    window.addEventListener('hashchange', update);
    return () => {
      window.removeEventListener('popstate', update);
      window.removeEventListener('hashchange', update);
    };
  }, [pathname]);
  useEffect(() => {
    const closeOutside = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        !details.current?.contains(event.target) &&
        details.current
      )
        details.current.open = false;
    };
    document.addEventListener('pointerdown', closeOutside);
    return () => document.removeEventListener('pointerdown', closeOutside);
  }, []);
  return (
    <nav
      className="language-nav"
      aria-label={label}
      onKeyDown={(event) => {
        const popup = details.current;
        if (!popup) return;
        const options = Array.from(
          popup.querySelectorAll<HTMLAnchorElement>('a[href]'),
        );
        if (event.key === 'Escape' && popup.open) {
          event.preventDefault();
          event.stopPropagation();
          popup.open = false;
          trigger.current?.focus();
          return;
        }
        if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key))
          return;
        event.preventDefault();
        const current = options.indexOf(
          document.activeElement as HTMLAnchorElement,
        );
        popup.open = true;
        const next =
          event.key === 'Home'
            ? 0
            : event.key === 'End'
              ? options.length - 1
              : current < 0
                ? event.key === 'ArrowUp'
                  ? options.length - 1
                  : 0
                : (current +
                    (event.key === 'ArrowDown' ? 1 : -1) +
                    options.length) %
                  options.length;
        options[next]?.focus();
      }}
      onBlur={(event) => {
        if (
          !event.currentTarget.contains(event.relatedTarget) &&
          details.current
        )
          details.current.open = false;
      }}
    >
      <details ref={details} className="language-selector">
        <summary
          ref={trigger}
          className="language-trigger"
          aria-label={`${label}: ${localeLabels[locale]}`}
        >
          <span>{localeShortLabels[locale]}</span>
          <ChevronDown
            className="language-chevron"
            size={14}
            aria-hidden="true"
          />
        </summary>
        <ul className="language-options">
          {locales.map((language) => (
            <li key={language}>
              <a
                href={switchLocale(pathname, language, suffix)}
                hrefLang={language}
                lang={language}
                aria-current={language === locale ? 'page' : undefined}
                onClick={(event) => {
                  rememberExplicitLocale(language);
                  event.currentTarget.href = switchLocale(
                    pathname,
                    language,
                    window.location.search + window.location.hash,
                  );
                  if (details.current) details.current.open = false;
                }}
              >
                <span>{localeLabels[language]}</span>
                {language === locale && <Check size={16} aria-hidden="true" />}
              </a>
            </li>
          ))}
        </ul>
      </details>
    </nav>
  );
}
