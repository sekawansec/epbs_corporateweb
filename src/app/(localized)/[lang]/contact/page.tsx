import { getContactDetails } from '@/features/contact/contact-details';
import { createPageMetadata } from '@/lib/seo';
import type { Metadata } from 'next';
import { ContactPage } from '@/features/contact/contact-page';
import { getDictionary, resolveLocale } from '@/i18n/get-dictionary';
export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const d = getDictionary(locale);
  return createPageMetadata(locale, 'contact', {
    title: d.nav.contact,
    description: Object.values(getContactDetails(locale)).some(Boolean)
      ? d.supporting.contact.intro
      : d.supporting.contact.pending,
  });
}
export default async function Page({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  return <ContactPage locale={await resolveLocale(params)} />;
}
