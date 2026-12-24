import { notFound } from 'next/navigation';
import { getService, services } from '@/content/services';
import { CapabilityDetail } from '@/features/expertise/capability-detail';
import { getDictionary, resolveLocale } from '@/i18n/get-dictionary';
import { canDisplayContent } from '@/lib/content-visibility';
import { createPageMetadata } from '@/lib/seo';

type Props = { params: Promise<{ lang: string; slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return services
    .filter((service) => canDisplayContent(service.status))
    .map(({ id }) => ({ slug: id }));
}

async function resolveCapability(params: Props['params']) {
  const locale = await resolveLocale(params);
  const { slug } = await params;
  const service = getService(slug);
  if (!service || !canDisplayContent(service.status)) notFound();
  return { locale, service };
}

export async function generateMetadata({ params }: Props) {
  const { locale, service } = await resolveCapability(params);
  return createPageMetadata(locale, `expertise/${service.id}`, {
    title: service.title[locale],
    description:
      service.description?.[locale] ??
      getDictionary(locale).supporting.expertise.intro,
    published: service.status === 'verified',
  });
}

export default async function Page({ params }: Props) {
  const { locale, service } = await resolveCapability(params);
  return <CapabilityDetail locale={locale} service={service} />;
}
