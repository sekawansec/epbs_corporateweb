import { Section } from './section';
import { Container } from './container';
import { SectionHeading } from '@/components/ui/section-heading';
export function PageSection({
  title,
  description,
  code,
  className = '',
  children,
}: {
  title: string;
  description?: string;
  code: string;
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <Section
      className={`support-section ${className}`}
      data-page-section={code}
    >
      <Container>
        <div data-page-reveal>
          <SectionHeading title={title} description={description} />
        </div>
        {children}
      </Container>
    </Section>
  );
}
