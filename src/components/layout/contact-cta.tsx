import { ArrowUpRight } from 'lucide-react';
import { Section } from './section';
import { Container } from './container';
import { SectionHeading } from '@/components/ui/section-heading';
import { Button } from '@/components/ui/button';
import { getDictionary } from '@/i18n/get-dictionary';
import { route } from '@/lib/routes';
import type { Locale } from '@/types/locale';
import '@/styles/supporting.css';
export function ContactCta({ locale, code }: { locale: Locale; code: string }) {
  const t = getDictionary(locale).supporting.common;
  return (
    <Section className="support-contact-cta" data-page-section={code}>
      <Container>
        <div data-page-reveal>
          <SectionHeading title={t.ctaTitle} description={t.ctaBody} />
          <Button variant="outline" href={route(locale, 'contact')}>
            {t.ctaAction}
            <ArrowUpRight size={20} aria-hidden="true" />
          </Button>
        </div>
      </Container>
    </Section>
  );
}
