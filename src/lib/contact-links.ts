import { site } from '@/config/site';
// Store only approved numbers in E.164 format. Invalid/missing values never
// become telephone or WhatsApp destinations.
export function getContactLinks(
  contacts: Pick<
    typeof site.contacts,
    'telephone' | 'whatsapp'
  > = site.contacts,
) {
  const valid = (number: string | null): number is string =>
    number !== null && /^\+[1-9]\d{1,14}$/.test(number);
  return {
    telephone: valid(contacts.telephone) ? `tel:${contacts.telephone}` : null,
    whatsapp: valid(contacts.whatsapp)
      ? `https://wa.me/${contacts.whatsapp.slice(1)}`
      : null,
  };
}
