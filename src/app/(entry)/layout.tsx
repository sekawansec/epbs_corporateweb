import type { Metadata } from 'next';
import { fontVariables } from '@/config/fonts';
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
    <html lang="id" className={fontVariables}>
      <body>{children}</body>
    </html>
  );
}
