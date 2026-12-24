import type { Locale } from '@/types/locale';
export type PagePath =
  | ''
  | 'about'
  | 'expertise'
  | 'projects'
  | 'contact'
  | `projects/${string}`
  | `expertise/${string}`;
export function route(locale: Locale, path: PagePath = '') {
  return `/${locale}/${path ? `${path}/` : ''}`;
}
export function switchLocale(pathname: string, locale: Locale, suffix = '') {
  const segments = pathname.split('/').filter(Boolean);
  return `/${[locale, ...segments.slice(1)].join('/')}/${suffix}`;
}
