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
    id: 'Konstruksi industri',
    en: 'Industrial construction',
    'zh-cn': '工业建筑',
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
  workProcess: [],
};
