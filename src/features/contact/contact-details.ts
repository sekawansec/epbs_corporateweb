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
        ? { href: `mailto:${encodeURIComponent(email)}`, text: email }
        : null,
    address: site.contacts.officeAddress?.[locale] ?? null,
    directions: publicHttps(site.contacts.directionsUrl),
    instagram: publicHttps(site.instagram),
  };
}
