import { assets } from '@/assets/manifest';
import type { Project } from '@/types/project';

// Existing reference routes retain their publication gate until client names are cleared.
const namedReferences: readonly Project[] = [
  ['worthfind-travel-goods', 'PT. Worthfind Travel Goods'],
  ['legend-packaging-indonesia', 'PT. Legend Packaging Indonesia'],
  ['super-rich-indonesia', 'PT. Super Rich Indonesia'],
].map(([slug, client]) => ({
  slug,
  client,
  location: null,
  category: null,
  featured: false,
  status: 'draft',
  cover: assets.project,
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
// These public summaries omit client identities and use labeled illustrations.
const documentedWork = (
  [
    {
      slug: 'factory-construction-klaten',
      location: 'Klaten',
      category: 'industrial-construction',
      cover: assets.homeStructure,
      translations: {
        id: {
          title: 'Pembangunan pabrik di Klaten',
          description:
            'Daftar pengalaman EPBS mencatat proyek pembangunan pabrik di Klaten. Profil perusahaan mendokumentasikan hasil pembangunan, termasuk tampak bangunan dan ruang pabrik.',
        },
        en: {
          title: 'Factory construction in Klaten',
          description:
            'EPBS’s experience register lists a factory construction project in Klaten. The company profile documents the completed building, including the exterior and factory interior.',
        },
        'zh-cn': {
          title: '克拉滕工厂建设',
          description:
            'EPBS 的工程经历记录中列有一项克拉滕工厂建设项目。公司资料记录了建成后的建筑外观和厂房内部。',
        },
      },
    },
    {
      slug: 'factory-expansion-jepara',
      location: 'Jepara',
      category: 'industrial-construction',
      cover: assets.homeSpace,
      translations: {
        id: {
          title: 'Perluasan pabrik di Jepara',
          description:
            'EPBS mencatat pekerjaan perluasan pabrik di Jepara. Profil perusahaan memuat dokumentasi proses perluasan di lokasi proyek.',
        },
        en: {
          title: 'Factory expansion in Jepara',
          description:
            'EPBS lists a factory expansion in Jepara. The company profile includes site documentation from the expansion work.',
        },
        'zh-cn': {
          title: '哲帕拉工厂扩建',
          description:
            'EPBS 的工程记录包含一项哲帕拉工厂扩建工程。公司资料收录了扩建期间的现场记录。',
        },
      },
    },
    {
      slug: 'commercial-building-jepara',
      location: 'Mayong, Jepara',
      category: 'commercial-construction',
      cover: assets.homeDetail,
      translations: {
        id: {
          title: 'Bangunan komersial di Mayong',
          description:
            'Portofolio EPBS mendokumentasikan pembangunan deretan rumah toko di Mayong, Jepara, dengan tampak bangunan yang sudah selesai.',
        },
        en: {
          title: 'Commercial buildings in Mayong',
          description:
            'The EPBS portfolio documents construction of a row of commercial shophouses in Mayong, Jepara, including the completed street-facing buildings.',
        },
        'zh-cn': {
          title: '马永商业店屋',
          description:
            'EPBS 的项目资料记录了哲帕拉马永的一排商业店屋建设，并收录了建成后沿街建筑的外观。',
        },
      },
    },
  ] satisfies readonly Pick<
    Project,
    'slug' | 'location' | 'category' | 'cover' | 'translations'
  >[]
).map((entry): Project => ({
  ...entry,
  client: null,
  featured: false,
  status: 'verified',
  gallery: [],
}));

export const projects: readonly Project[] = [
  ...namedReferences,
  ...documentedWork,
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
