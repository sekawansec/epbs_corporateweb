import type { Localized } from '@/types/locale';
export const site = {
  name: 'EPBS',
  // Public contact values are centralized here for EPBS review before deployment.
  contacts: {
    telephone: '+622917512063' as string | null,
    whatsapp: null as string | null,
    email: 'empatputraberliansejahtera@gmail.com' as string | null,
    officeAddress: {
      id: 'Mayong Square, Ruko No. 6, Jl. Raya Jepara–Kudus KM 21 No. 99, Sengonbugel, Mayong, Kabupaten Jepara, Jawa Tengah',
      en: 'Mayong Square, Shophouse No. 6, Jl. Raya Jepara–Kudus KM 21 No. 99, Sengonbugel, Mayong, Jepara Regency, Central Java',
      'zh-cn':
        '印度尼西亚中爪哇省哲帕拉县马永 Sengonbugel，Jepara–Kudus 路 KM 21 No. 99 Mayong Square 6 号商铺',
    } as Localized<string> | null,
    directionsUrl:
      'https://www.google.com/maps/search/?api=1&query=Mayong%20Square%20Ruko%20No.%206%20Jl.%20Raya%20Jepara%20Kudus%20KM%2021%20No.%2099%20Sengonbugel%20Mayong%20Jepara' as
        string | null,
  },
  // Official social account supplied in the design proposal.
  instagram: 'https://www.instagram.com/epbsconstruction/' as string | null,
  companyName: 'PT. Empat Putra Berlian Sejahtera',
  description: 'EPBS — construction and property development company profile.',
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
