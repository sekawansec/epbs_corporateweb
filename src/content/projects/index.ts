import { assets } from '@/assets/manifest';
import type { Project } from '@/types/project';

// Existing reference routes retain their publication gate until client names are cleared.
// Covers are matched to the profile photographs on pp. 49, 50 and 51.
const namedReferences: readonly Project[] = (
  [
    [
      'worthfind-travel-goods',
      'PT. Worthfind Travel Goods',
      { ...assets.hero, priority: 'normal' },
    ],
    [
      'legend-packaging-indonesia',
      'PT. Legend Packaging Indonesia',
      assets.project,
    ],
    [
      'super-rich-indonesia',
      'PT. Super Rich Indonesia',
      assets.factoryExterior,
    ],
  ] as const
).map(([slug, client, cover]) => ({
  slug,
  client,
  location: null,
  category: null,
  featured: false,
  status: 'draft',
  cover,
  gallery: [],
  translations: {
    id: {
      title: client,
      description:
        'Referensi proyek. Izin publikasi nama klien masih menunggu persetujuan.',
    },
    en: {
      title: client,
      description:
        'Project reference. Publication of the client name awaits approval.',
    },
    'zh-cn': {
      title: client,
      description: '项目参考资料。客户名称的公开发布有待批准。',
    },
  },
}));

// The profile documents these project types and locations on pp. 36–37 and 40, 42, 51.
// These public summaries omit client identities while using documented company photography.
const documentedWork = (
  [
    {
      slug: 'factory-construction-klaten',
      location: 'Klaten',
      category: 'industrial-construction',
      cover: assets.factoryExterior,
      gallery: [assets.factoryExterior, assets.factoryKlatenInterior],
      translations: {
        id: {
          title: 'Pembangunan pabrik di Klaten',
          description:
            'Daftar pengalaman EPBS mencatat proyek pembangunan pabrik di Klaten. Dokumentasi perusahaan menampilkan bangunan industri, ruang produksi, dan struktur rangka yang membentuk fasilitas tersebut.',
          scope: [
            'Pembangunan fasilitas pabrik',
            'Pekerjaan bangunan industri dan ruang produksi',
          ],
          outcome:
            'Profil perusahaan mendokumentasikan tampak luar bangunan serta ruang produksi yang telah selesai.',
        },
        en: {
          title: 'Factory construction in Klaten',
          description:
            'EPBS’s experience register lists a factory construction project in Klaten. Company documentation shows the industrial building, production space, and frame structure that shape the facility.',
          scope: [
            'Factory facility construction',
            'Industrial building and production space works',
          ],
          outcome:
            'The company profile documents the completed building exterior and production interior.',
        },
        'zh-cn': {
          title: '克拉滕工厂建设',
          description:
            'EPBS 的工程经历记录中列有一项克拉滕工厂建设项目。公司资料展示了构成该设施的工业建筑、生产空间和框架结构。',
          scope: ['工厂设施建设', '工业建筑及生产空间工程'],
          outcome: '公司资料记录了完工后的建筑外观和生产内部空间。',
        },
      },
    },
    {
      slug: 'factory-expansion-jepara',
      location: 'Jepara',
      category: 'industrial-construction',
      cover: assets.factoryEntrance,
      gallery: [assets.factoryEntrance],
      translations: {
        id: {
          title: 'Perluasan pabrik di Jepara',
          description:
            'EPBS mencatat pekerjaan perluasan pabrik di Jepara. Profil perusahaan memuat dokumentasi kawasan industri yang menjadi konteks pekerjaan perluasan tersebut.',
          scope: ['Perluasan bangunan pabrik'],
          outcome:
            'Dokumentasi perusahaan menunjukkan kawasan industri yang telah beroperasi sebagai bagian dari rekam jejak pekerjaan EPBS.',
        },
        en: {
          title: 'Factory expansion in Jepara',
          description:
            'EPBS lists a factory expansion in Jepara. The company profile includes documentation of the industrial facility that formed the context of the expansion work.',
          scope: ['Factory building expansion'],
          outcome:
            'Company documentation shows the operating industrial facility as part of EPBS’s documented track record.',
        },
        'zh-cn': {
          title: '哲帕拉工厂扩建',
          description:
            'EPBS 的工程记录包含一项哲帕拉工厂扩建工程。公司资料收录了该扩建工程相关工业设施的影像记录。',
          scope: ['厂房扩建'],
          outcome:
            '公司资料展示了投入使用的工业设施，作为 EPBS 工程业绩记录的一部分。',
        },
      },
    },
    {
      slug: 'commercial-building-jepara',
      location: 'Mayong, Jepara',
      category: 'commercial-construction',
      cover: assets.commercialMayong,
      gallery: [assets.commercialMayong],
      translations: {
        id: {
          title: 'Bangunan komersial di Mayong',
          description:
            'Portofolio EPBS mendokumentasikan pembangunan deretan rumah toko di Mayong, Jepara. Foto perusahaan menampilkan bangunan komersial yang telah selesai dan menghadap ke jalan.',
          scope: ['Pembangunan bangunan komersial berupa deretan rumah toko'],
          outcome:
            'Bangunan komersial yang selesai terdokumentasi dalam profil perusahaan sebagai bagian dari portofolio EPBS.',
        },
        en: {
          title: 'Commercial buildings in Mayong',
          description:
            'The EPBS portfolio documents construction of a row of commercial shophouses in Mayong, Jepara. Company photography shows the completed street-facing commercial buildings.',
          scope: ['Construction of commercial shophouse buildings'],
          outcome:
            'The completed commercial buildings are documented in the company profile as part of the EPBS portfolio.',
        },
        'zh-cn': {
          title: '马永商业店屋',
          description:
            'EPBS 的项目资料记录了哲帕拉马永的一排商业店屋建设。公司照片展示了完工后沿街的商业建筑。',
          scope: ['联排商业店屋建设'],
          outcome:
            '完工后的商业建筑已收录于公司资料，成为 EPBS 项目作品的一部分。',
        },
      },
    },
  ] satisfies readonly (Pick<
    Project,
    'slug' | 'location' | 'category' | 'cover' | 'gallery' | 'translations'
  > & {
    category: NonNullable<Project['category']>;
    location: string;
  })[]
).map((entry): Project => ({
  ...entry,
  client: null,
  featured: true,
  status: 'verified',
}));

export const projects: readonly Project[] = [
  ...namedReferences,
  ...documentedWork,
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
