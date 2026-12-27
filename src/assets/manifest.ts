import type { ImageAsset, VideoAsset } from '@/types/asset';
export const assets: {
  logo: ImageAsset;
  socialPreview: ImageAsset;
  hero: ImageAsset;
  project: ImageAsset;
  factoryExterior: ImageAsset;
  factoryInterior: ImageAsset;
  factoryKlatenInterior: ImageAsset;
  factoryEntrance: ImageAsset;
  commercialMayong: ImageAsset;
  clientFactory: ImageAsset;
  clientFactoryInterior: ImageAsset;
  clientResidence: ImageAsset;
  constructionFrame: ImageAsset;
  siteActivity: ImageAsset;
  residenceTerrace: ImageAsset;
  factoryFacadeDetail: ImageAsset;
  factoryCanopy: ImageAsset;
  factorySideCourtyard: ImageAsset;
  buildingCourtyard: ImageAsset;
  roofStructure: ImageAsset;
  // Set only when an approved local video and its poster exist.
  heroVideo?: VideoAsset;
} = {
  // Source: EPBS company profile p. 51 (Super Rich); project location on p. 37.
  factoryKlatenInterior: {
    kind: 'image',
    src: '/images/projects/factory-klaten-interior-1100.webp',
    width: 1100,
    height: 721,
    priority: 'normal',
    variants: [
      {
        src: '/images/projects/factory-klaten-interior-640.webp',
        width: 640,
      },
      {
        src: '/images/projects/factory-klaten-interior-960.webp',
        width: 960,
      },
      {
        src: '/images/projects/factory-klaten-interior-1100.webp',
        width: 1100,
      },
    ],
    alt: {
      id: 'Interior bangunan industri dengan kolom dan rangka atap baja berwarna biru, dari dokumentasi proyek Klaten dalam profil EPBS',
      en: 'Industrial building interior with blue steel columns and roof framing, from the Klaten project documentation in the EPBS profile',
      'zh-cn':
        'EPBS 公司资料中克拉滕项目的工业建筑内部照片，展示蓝色钢柱与钢屋架',
    },
  },
  // Source: epbs_photos/IMG_2388.heic; general company imagery, no project attribution.
  roofStructure: {
    kind: 'image',
    src: '/images/projects/client-roof-structure-1920.webp',
    width: 1920,
    height: 1440,
    priority: 'normal',
    variants: [
      {
        src: '/images/projects/client-roof-structure-640.webp',
        width: 640,
      },
      {
        src: '/images/projects/client-roof-structure-1200.webp',
        width: 1200,
      },
      {
        src: '/images/projects/client-roof-structure-1920.webp',
        width: 1920,
      },
    ],
    alt: {
      id: 'Detail rangka atap baja dan panel penerangan alami pada bangunan industri, dari foto yang diberikan EPBS',
      en: 'Steel roof framing and daylight panels inside an industrial building, in photography supplied by EPBS',
      'zh-cn': 'EPBS 提供的工业建筑钢屋架与采光板细节照片',
    },
  },
  // Source: epbs_photos/IMG_2420.heic; general company imagery, no project attribution.
  buildingCourtyard: {
    kind: 'image',
    src: '/images/projects/client-building-courtyard-1440.webp',
    width: 1440,
    height: 1920,
    priority: 'normal',
    variants: [
      {
        src: '/images/projects/client-building-courtyard-640.webp',
        width: 640,
      },
      {
        src: '/images/projects/client-building-courtyard-960.webp',
        width: 960,
      },
      {
        src: '/images/projects/client-building-courtyard-1440.webp',
        width: 1440,
      },
    ],
    alt: {
      id: 'Bangunan satu lantai dengan pohon dan halaman berpaving, dari foto yang diberikan EPBS',
      en: 'Single-storey building with a tree and paved courtyard, in photography supplied by EPBS',
      'zh-cn': 'EPBS 提供的单层建筑、树木与铺砖庭院照片',
    },
  },
  // Source: epbs_photos/IMG_1607.heic; general company imagery, no project attribution.
  factorySideCourtyard: {
    kind: 'image',
    src: '/images/projects/client-factory-side-courtyard-1440.webp',
    width: 1440,
    height: 1920,
    priority: 'normal',
    variants: [
      {
        src: '/images/projects/client-factory-side-courtyard-640.webp',
        width: 640,
      },
      {
        src: '/images/projects/client-factory-side-courtyard-960.webp',
        width: 960,
      },
      {
        src: '/images/projects/client-factory-side-courtyard-1440.webp',
        width: 1440,
      },
    ],
    alt: {
      id: 'Halaman berpaving di antara bangunan industri, dari foto yang diberikan EPBS',
      en: 'Paved courtyard between industrial buildings, in photography supplied by EPBS',
      'zh-cn': 'EPBS 提供的工业建筑之间铺砖庭院照片',
    },
  },
  // Source: epbs_photos/IMG_2481.HEIC; general company imagery, no project attribution.
  factoryCanopy: {
    kind: 'image',
    src: '/images/projects/client-factory-canopy-1440.webp',
    width: 1440,
    height: 1920,
    priority: 'normal',
    variants: [
      {
        src: '/images/projects/client-factory-canopy-640.webp',
        width: 640,
      },
      {
        src: '/images/projects/client-factory-canopy-960.webp',
        width: 960,
      },
      {
        src: '/images/projects/client-factory-canopy-1440.webp',
        width: 1440,
      },
    ],
    alt: {
      id: 'Detail kanopi kaca dan rangka penyangga di pintu masuk bangunan, dari foto yang diberikan EPBS',
      en: 'Glass entrance canopy and its supporting frame, in photography supplied by EPBS',
      'zh-cn': 'EPBS 提供的建筑入口玻璃雨棚及支撑框架细节照片',
    },
  },
  // Source: epbs_photos/IMG_2476.heic; general company imagery, no project attribution.
  factoryFacadeDetail: {
    kind: 'image',
    src: '/images/projects/client-factory-facade-detail-1440.webp',
    width: 1440,
    height: 1920,
    priority: 'normal',
    variants: [
      {
        src: '/images/projects/client-factory-facade-detail-640.webp',
        width: 640,
      },
      {
        src: '/images/projects/client-factory-facade-detail-960.webp',
        width: 960,
      },
      {
        src: '/images/projects/client-factory-facade-detail-1440.webp',
        width: 1440,
      },
    ],
    alt: {
      id: 'Deretan jendela dan fasad bangunan industri dilihat dari samping, dari foto yang diberikan EPBS',
      en: 'Side view of an industrial facade and rows of windows, in photography supplied by EPBS',
      'zh-cn': 'EPBS 提供的工业建筑侧面照片，展示外立面与成排窗户',
    },
  },
  // Source: epbs_photos/IMG_1324.HEIC; general company imagery, no project attribution.
  residenceTerrace: {
    kind: 'image',
    src: '/images/projects/client-residence-terrace-1440.webp',
    width: 1440,
    height: 1920,
    priority: 'normal',
    variants: [
      {
        src: '/images/projects/client-residence-terrace-640.webp',
        width: 640,
      },
      {
        src: '/images/projects/client-residence-terrace-960.webp',
        width: 960,
      },
      {
        src: '/images/projects/client-residence-terrace-1440.webp',
        width: 1440,
      },
    ],
    alt: {
      id: 'Teras beratap dengan meja kayu dan taman di depannya, dari foto yang diberikan EPBS',
      en: 'Covered terrace with a wooden table and garden beyond, in photography supplied by EPBS',
      'zh-cn': 'EPBS 提供的带顶露台照片，展示木桌及前方花园',
    },
  },
  // Client originals stay in epbs_photos; web derivatives contain no EXIF data.
  // These images illustrate company capabilities, not named project case studies.
  clientFactory: {
    kind: 'image',
    src: '/images/projects/client-factory-1920.webp',
    width: 1920,
    height: 1280,
    priority: 'normal',
    variants: [
      { src: '/images/projects/client-factory-640.webp', width: 640 },
      { src: '/images/projects/client-factory-1200.webp', width: 1200 },
      { src: '/images/projects/client-factory-1920.webp', width: 1920 },
    ],
    alt: {
      id: 'Fasad bangunan pabrik dengan halaman berpaving, dari foto yang diberikan EPBS',
      en: 'Factory facade and paved courtyard in photography supplied by EPBS',
      'zh-cn': 'EPBS 提供的厂房外立面与铺砖庭院照片',
    },
  },
  clientFactoryInterior: {
    kind: 'image',
    src: '/images/projects/client-factory-interior-1440.webp',
    width: 1440,
    height: 1920,
    priority: 'normal',
    variants: [
      { src: '/images/projects/client-factory-interior-640.webp', width: 640 },
      { src: '/images/projects/client-factory-interior-960.webp', width: 960 },
      {
        src: '/images/projects/client-factory-interior-1440.webp',
        width: 1440,
      },
    ],
    alt: {
      id: 'Interior bangunan industri dengan rangka atap baja dan lantai terbuka, dari foto yang diberikan EPBS',
      en: 'Industrial interior with steel roof framing and an open floor in photography supplied by EPBS',
      'zh-cn': 'EPBS 提供的工业建筑内部照片，展示钢屋架与开阔地面',
    },
  },
  clientResidence: {
    kind: 'image',
    src: '/images/projects/client-residence-1440.webp',
    width: 1440,
    height: 1920,
    priority: 'normal',
    variants: [
      { src: '/images/projects/client-residence-640.webp', width: 640 },
      { src: '/images/projects/client-residence-960.webp', width: 960 },
      { src: '/images/projects/client-residence-1440.webp', width: 1440 },
    ],
    alt: {
      id: 'Eksterior hunian dua lantai dengan balkon, dari foto yang diberikan EPBS',
      en: 'Two-storey residence exterior with a balcony in photography supplied by EPBS',
      'zh-cn': 'EPBS 提供的带阳台两层住宅外观照片',
    },
  },
  constructionFrame: {
    kind: 'image',
    src: '/images/projects/client-construction-frame-1440.webp',
    width: 1440,
    height: 1920,
    priority: 'normal',
    variants: [
      {
        src: '/images/projects/client-construction-frame-640.webp',
        width: 640,
      },
      {
        src: '/images/projects/client-construction-frame-960.webp',
        width: 960,
      },
      {
        src: '/images/projects/client-construction-frame-1440.webp',
        width: 1440,
      },
    ],
    alt: {
      id: 'Struktur kolom baja dan rangka atap pada tahap konstruksi, dari foto yang diberikan EPBS',
      en: 'Steel columns and roof framing during construction in photography supplied by EPBS',
      'zh-cn': 'EPBS 提供的施工阶段钢柱与屋架照片',
    },
  },
  siteActivity: {
    kind: 'image',
    src: '/images/projects/client-site-activity-896.webp',
    width: 896,
    height: 1195,
    priority: 'normal',
    variants: [
      { src: '/images/projects/client-site-activity-640.webp', width: 640 },
      { src: '/images/projects/client-site-activity-896.webp', width: 896 },
    ],
    alt: {
      id: 'Petugas berhelm dan rompi keselamatan di lapangan, dari foto yang diberikan EPBS',
      en: 'A person wearing a hard hat and safety vest on site, in photography supplied by EPBS',
      'zh-cn': 'EPBS 提供的现场人员照片，人员佩戴安全帽并穿着反光背心',
    },
  },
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
