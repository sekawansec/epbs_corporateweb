import type { Locale } from '@/types/locale';
export const locales = [
  'id',
  'en',
  'zh-cn',
] as const satisfies readonly Locale[];
export const defaultLocale: Locale = 'id';
export const localeLabels: Record<Locale, string> = {
  id: 'Bahasa Indonesia',
  en: 'English',
  'zh-cn': '简体中文',
};
export function isLocale(value: string): value is Locale {
  return locales.some((locale) => locale === value);
}

export const localeShortLabels: Record<Locale, string> = {
  id: 'ID',
  en: 'EN',
  'zh-cn': '中文',
};
