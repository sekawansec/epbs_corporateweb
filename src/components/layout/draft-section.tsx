import { isDevelopment } from '@/lib/content-visibility';
import { getDictionary } from '@/i18n/get-dictionary';
import { PageSection } from './page-section';
import { ContentPending } from '@/components/ui/content-pending';
import type { Locale } from '@/types/locale';
export function DraftSection({
  locale,
  title,
  body,
  code,
}: {
  locale: Locale;
  title: string;
  body?: string;
  code: string;
}) {
  if (!isDevelopment) return null;
  const t = getDictionary(locale).supporting.common;
  return (
    <PageSection title={title} code={code}>
      <ContentPending body={body ?? t.pendingBody} label={t.development} />
    </PageSection>
  );
}
