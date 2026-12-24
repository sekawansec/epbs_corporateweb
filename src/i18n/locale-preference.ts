import type { Locale } from '@/types/locale';

export const explicitLocaleStorageKey = 'epbs:preferred-locale';

export function rememberExplicitLocale(locale: Locale) {
  try {
    window.localStorage.setItem(explicitLocaleStorageKey, locale);
  } catch {
    // Navigation still works when storage is unavailable.
  }
}
