import { SectionHeading } from './section-heading';
export function PageIntro(props: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return <SectionHeading {...props} level={1} />;
}
