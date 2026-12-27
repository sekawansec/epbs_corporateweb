import { site } from '@/config/site';
import { getContactLinks } from '@/lib/contact-links';
import type { Locale } from '@/types/locale';
function publicHttps(value: string | null) {
  if (!value) return null;
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && !url.username && !url.password
      ? url.href
      : null;
  } catch {
    return null;
  }
}
function displayTelephone(value: string) {
  const indonesian = /^(\+62)(\d{3})(\d+)$/.exec(value);
  return indonesian
    ? `${indonesian[1]} ${indonesian[2]} ${indonesian[3]}`
    : value;
}
export function getContactDetails(locale: Locale) {
  const links = getContactLinks();
  const email = site.contacts.email;
  const officeAddress = site.contacts.officeAddress;
  // Use the supplied office address as the destination, never inferred coordinates.
  const directions = officeAddress?.id
    ? new URL('https://www.google.com/maps/dir/')
    : null;
  if (directions && officeAddress) {
    directions.searchParams.set('api', '1');
    directions.searchParams.set('destination', officeAddress.id);
  }
  return {
    telephone:
      links.telephone && site.contacts.telephone
        ? {
            href: links.telephone,
            text: displayTelephone(site.contacts.telephone),
          }
        : null,
    whatsapp:
      links.whatsapp && site.contacts.whatsapp
        ? { href: links.whatsapp, text: site.contacts.whatsapp }
        : null,
    email:
      email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
        ? { href: `mailto:${email}`, text: email }
        : null,
    address: officeAddress?.[locale] ?? null,
    directions: directions?.href ?? null,
    instagram: publicHttps(site.instagram),
  };
}
