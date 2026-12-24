import { assets } from '@/assets/manifest';
import { projects } from '@/content/projects';
import { getDictionary } from '@/i18n/get-dictionary';
import { route } from '@/lib/routes';
import { Container } from '@/components/layout/container';
import { Section } from '@/components/layout/section';
import { Gallery } from '@/components/media/gallery';
import { SectionHeading } from './section-heading';
import { Button } from './button';
import { TextLink } from './text-link';
import { ProjectCard } from './project-card';
import type { Locale } from '@/types/locale';
const colors = [
  '#17382E',
  '#191F1D',
  '#F5F3EF',
  '#FFFFFF',
  '#39B36B',
  '#A7AAA4',
];
export function DesignPreview({ locale }: { locale: Locale }) {
  const d = getDictionary(locale);
  const p = d.preview;
  return (
    <Section className="design-preview">
      <Container>
        <SectionHeading
          eyebrow={p.eyebrow}
          title={p.title}
          description={p.description}
        />
        <div className="preview-block">
          <h3>{p.palette}</h3>
          <div className="palette-grid">
            {colors.map((color, i) => (
              <div key={color}>
                <div className="palette-swatch" style={{ background: color }} />
                <p>
                  {p.colors[i]}
                  <br />
                  <span className="caption">{color}</span>
                </p>
              </div>
            ))}
          </div>
        </div>
        <div className="preview-block">
          <h3>{p.typography}</h3>
          <p className="hero-title">{p.sample}</p>
          <p className="type-h1">{p.sample}</p>
          <h2>{p.sample}</h2>
          <h3>{p.sample}</h3>
          <p>{p.body}</p>
          <p className="caption">{p.caption}</p>
        </div>
        <div className="preview-block">
          <h3>{p.buttons}</h3>
          <div className="button-row">
            <Button href={route(locale, 'contact')}>{p.primary}</Button>
            <Button variant="secondary" href={route(locale, 'contact')}>
              {p.secondary}
            </Button>
            <Button variant="outline" href={route(locale, 'contact')}>
              {p.outline}
            </Button>
            <Button variant="text" href={route(locale, 'contact')}>
              {p.text}
            </Button>
            <TextLink href={route(locale, 'projects')}>
              {d.ui.viewProject}
            </TextLink>
          </div>
        </div>
        <div className="preview-block">
          <h3>{p.project}</h3>
          <div className="preview-card">
            <ProjectCard project={projects[0]} locale={locale} />
          </div>
        </div>
        <div className="preview-block">
          <h3>{p.gallery}</h3>
          <Gallery
            images={[assets.project, assets.hero]}
            locale={locale}
            labels={d.ui}
          />
        </div>
      </Container>
    </Section>
  );
}
