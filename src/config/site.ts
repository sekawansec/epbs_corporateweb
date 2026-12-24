import type { Localized } from '@/types/locale';
export const site = {
  name: 'EPBS',
  // Approved E.164 numbers only; null keeps the localized contact-page fallback.
  contacts: {
    telephone: null as string | null,
    whatsapp: null as string | null,
    email: null as string | null,
    officeAddress: null as Localized<string> | null,
    directionsUrl: null as string | null,
  },
  // Publish only after EPBS verifies the official account URL.
  instagram: null as string | null,
  companyName: 'PT. Empat Putra Berlian Sejahtera',
  description: 'EPBS — industrial construction company profile.',
} as const;

// Public metadata must use the approved HTTPS origin, never a guessed domain.
export function getSiteOrigin(value = process.env.SITE_URL): string | null {
  if (!value?.trim()) return null;
  let url: URL;
  try {
    url = new URL(value.trim());
  } catch {
    throw new Error('SITE_URL must be an absolute HTTPS origin.');
  }
  if (
    url.protocol !== 'https:' ||
    url.username ||
    url.password ||
    url.pathname !== '/' ||
    url.search ||
    url.hash
  ) {
    throw new Error(
      'SITE_URL must be an HTTPS origin without credentials, a path, query or fragment.',
    );
  }
  return url.origin;
}
