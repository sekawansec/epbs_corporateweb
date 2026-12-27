import type { Localized } from '@/types/locale';
import type { ImageAsset } from '@/types/asset';
import { site } from '@/config/site';

interface EditorialText {
  status: 'draft' | 'verified';
  text: Localized<string>;
}
export interface Company {
  name: string;
  shortName: string;
  sector: Localized<string>;
  base: Localized<string>;
  establishedYear: number | null;
  history: readonly {
    status: 'draft' | 'verified';
    year: string;
    date?: string;
    image?: ImageAsset;
    title: Localized<string>;
    description: Localized<string>;
  }[];
  vision: EditorialText | null;
  mission: EditorialText | null;
  values: readonly {
    status: 'draft' | 'verified';
    title: Localized<string>;
    description: Localized<string>;
  }[];
  leadership: readonly {
    status: 'draft' | 'verified';
    name: string;
    role: Localized<string>;
    photo: ImageAsset;
  }[];
  credentials: readonly {
    status: 'draft' | 'verified';
    public: boolean;
    title: Localized<string>;
    issuer: string | null;
  }[];
  workProcess: readonly {
    status: 'draft' | 'verified';
    title: Localized<string>;
    description: Localized<string>;
  }[];
}

export const company: Company = {
  name: site.companyName,
  shortName: site.name,
  sector: {
    id: 'Konstruksi dan pengembangan properti',
    en: 'Construction and property development',
    'zh-cn': '建筑工程与房地产开发',
  },
  // Historical company base and incorporation milestones from the profile, pp. 1–3.
  base: {
    id: 'Mayong, Jepara, Jawa Tengah',
    en: 'Mayong, Jepara, Central Java',
    'zh-cn': '中爪哇省哲帕拉县马永',
  },
  establishedYear: 2018,
  history: [
    {
      status: 'verified',
      year: '2018',
      date: '2018-03-15',
      title: {
        id: 'Pendirian perusahaan',
        en: 'Company founded',
        'zh-cn': '公司成立',
      },
      description: {
        id: 'PT. Empat Putra Berlian Sejahtera didirikan sebagai perseroan terbatas.',
        en: 'PT. Empat Putra Berlian Sejahtera was established as a limited liability company.',
        'zh-cn': 'PT. Empat Putra Berlian Sejahtera 以有限责任公司形式成立。',
      },
    },
    {
      status: 'verified',
      year: '2018',
      date: '2018-04-10',
      title: {
        id: 'Pengesahan badan hukum',
        en: 'Legal entity approved',
        'zh-cn': '法人资格获批',
      },
      description: {
        id: 'Pendirian badan hukum perusahaan memperoleh pengesahan.',
        en: 'The company received formal approval of its incorporation.',
        'zh-cn': '公司的法人设立获得正式核准。',
      },
    },
  ],
  vision: null,
  mission: null,
  values: [],
  leadership: [],
  credentials: [],
  workProcess: [
    {
      status: 'verified',
      title: {
        id: 'Eksplorasi',
        en: 'Discovery',
        'zh-cn': '需求调研',
      },
      description: {
        id: 'Memahami kebutuhan, konteks lokasi, dan tujuan proyek sebelum lingkup pekerjaan disusun.',
        en: 'Understanding requirements, site context, and project objectives before the scope is defined.',
        'zh-cn': '在确定工作范围之前，了解项目需求、场地条件与建设目标。',
      },
    },
    {
      status: 'verified',
      title: {
        id: 'Perencanaan',
        en: 'Planning',
        'zh-cn': '规划协调',
      },
      description: {
        id: 'Menyelaraskan lingkup, urutan kerja, dan koordinasi tim agar pelaksanaan berjalan terarah.',
        en: 'Aligning scope, work sequencing, and team coordination so delivery remains controlled.',
        'zh-cn': '协调工作范围、施工顺序与团队配合，确保项目实施有序推进。',
      },
    },
    {
      status: 'verified',
      title: {
        id: 'Pelaksanaan',
        en: 'Construction',
        'zh-cn': '施工实施',
      },
      description: {
        id: 'Mengelola pekerjaan konstruksi dengan perhatian pada mutu, keselamatan, dan dokumentasi lapangan.',
        en: 'Managing construction work with attention to quality, safety, and site documentation.',
        'zh-cn': '在施工过程中注重质量、安全与现场记录，统筹推进工程建设。',
      },
    },
    {
      status: 'verified',
      title: {
        id: 'Serah terima',
        en: 'Handover',
        'zh-cn': '竣工交付',
      },
      description: {
        id: 'Menyelesaikan pekerjaan, meninjau hasil akhir, dan mendukung transisi bangunan untuk digunakan.',
        en: 'Completing the work, reviewing the final result, and supporting the building’s transition into use.',
        'zh-cn': '完成施工内容，检查最终成果，并支持建筑投入使用。',
      },
    },
  ],
};
