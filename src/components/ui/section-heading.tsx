export function SectionHeading({
  eyebrow,
  title,
  description,
  level = 2,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  level?: 1 | 2 | 3;
}) {
  const Heading = level === 1 ? 'h1' : level === 2 ? 'h2' : 'h3';
  return (
    <div className="section-heading-group">
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <Heading className="section-heading">{title}</Heading>
      {description && <p className="lead">{description}</p>}
    </div>
  );
}
