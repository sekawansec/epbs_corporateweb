import type { Metadata } from 'next';
import { fontVariables, fontStyles } from '@/config/fonts';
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
    <html lang="en" className={fontVariables} style={fontStyles}>
      <body>{children}</body>
    </html>
  );
}
