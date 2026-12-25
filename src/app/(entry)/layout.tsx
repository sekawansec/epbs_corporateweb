import type { Metadata } from 'next';
import { fontVariables } from '@/config/fonts';
import { defaultLocale } from '@/i18n/config';
import { createEntryMetadata } from '@/lib/seo';
export function generateMetadata(): Metadata {
  return createEntryMetadata();
}

export default function EntryLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang={defaultLocale === 'zh-cn' ? 'zh-CN' : defaultLocale}
      dir="ltr"
      className={fontVariables}
    >
      <body>{children}</body>
    </html>
  );
}
