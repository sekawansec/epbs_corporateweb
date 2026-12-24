import type { Localized } from './locale';
import type { ImageAsset } from './asset';
export type ProjectCategory =
  | 'industrial-construction'
  | 'commercial-construction'
  | 'property-development';
export interface ProjectTranslation {
  title: string;
  description: string;
  scope?: readonly string[];
  journey?: readonly {
    date?: string;
    title: string;
    description: string;
    image?: ImageAsset;
  }[];
  outcome?: string;
}
export interface Project {
  slug: string;
  client: string | null;
  location: string | null;
  category: ProjectCategory | null;
  featured: boolean;
  status: 'draft' | 'verified';
  cover: ImageAsset;
  gallery: readonly ImageAsset[];
  translations: Localized<ProjectTranslation>;
}
