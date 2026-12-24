import type { Localized } from './locale';
export type AssetPriority = 'critical' | 'high' | 'normal' | 'deferred';
export interface ImageAsset {
  kind: 'image';
  placeholder?: boolean;
  src: string;
  width: number;
  height: number;
  alt: Localized<string>;
  priority: AssetPriority;
  variants?: readonly { src: string; width: number }[];
}
export interface VideoAsset {
  kind: 'video';
  src: string;
  type: 'video/mp4' | 'video/webm';
  poster: ImageAsset;
  priority: 'deferred';
}
