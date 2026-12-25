import type { ImageAsset, VideoAsset } from '@/types/asset';
export const assets: {
  logo: ImageAsset;
  socialPreview: ImageAsset;
  hero: ImageAsset;
  project: ImageAsset;
  factoryExterior: ImageAsset;
  factoryInterior: ImageAsset;
  factoryEntrance: ImageAsset;
  commercialMayong: ImageAsset;
  // Set only when an approved local video and its poster exist.
  heroVideo?: VideoAsset;
} = {
  socialPreview: {
    kind: 'image',
    src: '/images/brand/social-preview.jpg',
    width: 1200,
    height: 630,
    priority: 'deferred',
    alt: {
      id: 'EPBS — Membangun Industri. Menggerakkan Kemajuan.',
      en: 'EPBS — Building Industry. Shaping Progress.',
      'zh-cn': 'EPBS — 建设产业空间，推动发展进程。',
    },
  },
  logo: {
    kind: 'image',
    src: '/images/brand/epbs-logo.svg',
    width: 412,
    height: 239,
    priority: 'critical',
    alt: {
      id: 'Logo EPBS',
      en: 'EPBS logo',
      'zh-cn': 'EPBS 标志',
    },
  },
  hero: {
    kind: 'image',
    src: '/images/projects/industrial-aerial.jpg',
    width: 1639,
    height: 791,
    priority: 'critical',
    variants: [
      { src: '/images/projects/industrial-aerial-768.webp', width: 768 },
      { src: '/images/projects/industrial-aerial-1200.webp', width: 1200 },
      { src: '/images/projects/industrial-aerial-1639.webp', width: 1639 },
    ],
    alt: {
      id: 'Foto aerial fasilitas industri yang terdokumentasi dalam profil EPBS',
      en: 'Aerial photograph of an industrial facility documented in the EPBS profile',
      'zh-cn': 'EPBS 公司资料中记载的工业设施航拍照片',
    },
  },
  project: {
    kind: 'image',
    src: '/images/projects/industrial-campus-aerial.jpg',
    width: 1457,
    height: 608,
    priority: 'high',
    variants: [
      { src: '/images/projects/industrial-campus-aerial-768.webp', width: 768 },
      {
        src: '/images/projects/industrial-campus-aerial-1200.webp',
        width: 1200,
      },
      {
        src: '/images/projects/industrial-campus-aerial-1457.webp',
        width: 1457,
      },
    ],
    alt: {
      id: 'Foto aerial kawasan pabrik yang terdokumentasi dalam profil EPBS',
      en: 'Aerial photograph of a factory campus documented in the EPBS profile',
      'zh-cn': 'EPBS 公司资料中记载的厂区航拍照片',
    },
  },
  factoryExterior: {
    kind: 'image',
    src: '/images/projects/factory-exterior.jpg',
    width: 1092,
    height: 648,
    priority: 'normal',
    variants: [
      { src: '/images/projects/factory-exterior-640.webp', width: 640 },
      { src: '/images/projects/factory-exterior-960.webp', width: 960 },
      { src: '/images/projects/factory-exterior-1092.webp', width: 1092 },
    ],
    alt: {
      id: 'Tampak luar bangunan pabrik yang terdokumentasi dalam profil EPBS',
      en: 'Exterior of a factory building documented in the EPBS profile',
      'zh-cn': 'EPBS 公司资料中记载的厂房外观',
    },
  },
  factoryInterior: {
    kind: 'image',
    src: '/images/projects/factory-interior.jpg',
    width: 1280,
    height: 576,
    priority: 'normal',
    variants: [
      { src: '/images/projects/factory-interior-640.webp', width: 640 },
      { src: '/images/projects/factory-interior-960.webp', width: 960 },
      { src: '/images/projects/factory-interior-1280.webp', width: 1280 },
    ],
    alt: {
      id: 'Ruang produksi dan struktur rangka pabrik yang terdokumentasi dalam profil EPBS',
      en: 'Production space and steel frame structure documented in the EPBS profile',
      'zh-cn': 'EPBS 公司资料中记载的生产空间及钢构框架',
    },
  },
  factoryEntrance: {
    kind: 'image',
    src: '/images/projects/factory-entrance.jpg',
    width: 1040,
    height: 643,
    priority: 'normal',
    variants: [
      { src: '/images/projects/factory-entrance-640.webp', width: 640 },
      { src: '/images/projects/factory-entrance-1040.webp', width: 1040 },
    ],
    alt: {
      id: 'Pintu masuk kawasan industri yang terdokumentasi dalam profil EPBS',
      en: 'Entrance to an industrial facility documented in the EPBS profile',
      'zh-cn': 'EPBS 公司资料中记载的工业设施入口',
    },
  },
  commercialMayong: {
    kind: 'image',
    src: '/images/projects/mayong-commercial.jpg',
    width: 872,
    height: 653,
    priority: 'normal',
    variants: [
      { src: '/images/projects/mayong-commercial-640.webp', width: 640 },
      { src: '/images/projects/mayong-commercial-872.webp', width: 872 },
    ],
    alt: {
      id: 'Deretan bangunan komersial di Mayong yang terdokumentasi dalam profil EPBS',
      en: 'Row of commercial buildings in Mayong documented in the EPBS profile',
      'zh-cn': 'EPBS 公司资料中记载的马永商业建筑',
    },
  },
};
