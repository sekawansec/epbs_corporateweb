import type { ImageAsset, VideoAsset } from '@/types/asset';
export const assets: {
  logo: ImageAsset;
  socialPreview: ImageAsset;
  hero: ImageAsset;
  project: ImageAsset;
  homeStructure: ImageAsset;
  homeSpace: ImageAsset;
  homeDetail: ImageAsset;
  // Set only when an approved local video and its poster exist.
  heroVideo?: VideoAsset;
} = {
  socialPreview: {
    kind: 'image',
    placeholder: true,
    src: '/images/brand/social-preview.png',
    width: 1200,
    height: 630,
    priority: 'deferred',
    alt: {
      id: 'EPBS — kartu pratinjau sosial, menunggu persetujuan',
      en: 'EPBS — social preview artwork, awaiting approval',
      'zh-cn': 'EPBS — 社交预览图片，有待批准',
    },
  },
  logo: {
    kind: 'image',
    placeholder: true,
    src: '/images/brand/epbs-development.svg',
    width: 412,
    height: 239,
    priority: 'critical',
    alt: {
      id: 'EPBS — identitas sementara',
      en: 'EPBS — provisional identity',
      'zh-cn': 'EPBS — 临时标识',
    },
  },
  hero: {
    kind: 'image',
    placeholder: true,
    src: '/images/home/industrial-placeholder.svg',
    width: 1600,
    height: 900,
    priority: 'critical',
    alt: {
      id: 'Ilustrasi arsitektur untuk pengembangan, bukan foto proyek EPBS',
      en: 'Development architectural illustration, not an EPBS project photograph',
      'zh-cn': '开发用建筑插图，非 EPBS 项目照片',
    },
  },
  project: {
    kind: 'image',
    placeholder: true,
    src: '/images/projects/project-placeholder.svg',
    width: 1200,
    height: 800,
    priority: 'deferred',
    alt: {
      id: 'Placeholder proyek — foto menunggu persetujuan',
      en: 'Project placeholder — approved photography pending',
      'zh-cn': '项目占位图 — 等待批准的照片',
    },
  },
  homeStructure: {
    kind: 'image',
    placeholder: true,
    src: '/images/home/structure-placeholder.svg',
    width: 1600,
    height: 1100,
    priority: 'normal',
    alt: {
      id: 'Studi struktur — ilustrasi pengembangan, bukan foto proyek EPBS',
      en: 'Structural study — development illustration, not an EPBS project photo',
      'zh-cn': '结构研究 — 开发用插图，非 EPBS 项目照片',
    },
  },
  homeSpace: {
    kind: 'image',
    placeholder: true,
    src: '/images/home/space-placeholder.svg',
    width: 1600,
    height: 1100,
    priority: 'normal',
    alt: {
      id: 'Studi ruang — ilustrasi pengembangan, bukan foto proyek EPBS',
      en: 'Spatial study — development illustration, not an EPBS project photo',
      'zh-cn': '空间研究 — 开发用插图，非 EPBS 项目照片',
    },
  },
  homeDetail: {
    kind: 'image',
    placeholder: true,
    src: '/images/home/detail-placeholder.svg',
    width: 1600,
    height: 1100,
    priority: 'normal',
    alt: {
      id: 'Studi detail — ilustrasi pengembangan, bukan foto proyek EPBS',
      en: 'Detail study — development illustration, not an EPBS project photo',
      'zh-cn': '细节研究 — 开发用插图，非 EPBS 项目照片',
    },
  },
};
