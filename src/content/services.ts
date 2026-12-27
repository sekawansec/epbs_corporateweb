import type { Localized } from '@/types/locale';
import type { ImageAsset } from '@/types/asset';
import type { ProjectCategory } from '@/types/project';
import { assets } from '@/assets/manifest';

export interface Service {
  id: ProjectCategory;
  status: 'draft' | 'verified';
  title: Localized<string>;
  description: Localized<string> | null;
  scope: Localized<readonly string[]> | null;
  cover: ImageAsset;
  gallery?: readonly ImageAsset[];
}

// Historical capabilities documented in the company profile, pp. 36–42 and 49–51.
export const services: readonly Service[] = [
  {
    id: 'industrial-construction',
    status: 'verified',
    title: {
      id: 'Konstruksi industri',
      en: 'Industrial construction',
      'zh-cn': '工业建筑',
    },
    description: {
      id: 'Pengalaman EPBS mencakup pembangunan fasilitas pabrik di Jepara dan Klaten serta pekerjaan perluasan pabrik di Jepara.',
      en: 'EPBS’s documented industrial work includes factory construction in Jepara and Klaten and a factory expansion in Jepara.',
      'zh-cn':
        'EPBS 的工业建筑经验包括哲帕拉和克拉滕的工厂建设，以及哲帕拉的工厂扩建。',
    },
    scope: {
      id: ['Pembangunan fasilitas pabrik', 'Perluasan bangunan pabrik'],
      en: ['Factory facility construction', 'Factory building expansion'],
      'zh-cn': ['工厂设施建设', '厂房扩建'],
    },
    cover: assets.clientFactory,
    gallery: [assets.roofStructure, assets.clientFactoryInterior],
  },
  {
    id: 'commercial-construction',
    status: 'verified',
    title: {
      id: 'Konstruksi komersial',
      en: 'Commercial construction',
      'zh-cn': '商业建筑',
    },
    description: {
      id: 'Profil perusahaan mendokumentasikan pembangunan bangunan komersial berupa deretan rumah toko di Mayong, Jepara.',
      en: 'The company profile documents construction of a commercial shophouse development in Mayong, Jepara.',
      'zh-cn': '公司资料记录了在哲帕拉马永建设的一处联排商铺项目。',
    },
    scope: {
      id: ['Pembangunan bangunan komersial berupa deretan rumah toko'],
      en: ['Construction of commercial shophouse buildings'],
      'zh-cn': ['联排商业店屋建设'],
    },
    cover: assets.commercialMayong,
    gallery: [assets.commercialMayong],
  },
  {
    id: 'property-development',
    // The client confirms this business area; no specific development or offer is asserted.
    status: 'verified',
    title: {
      id: 'Pengembangan properti',
      en: 'Property development',
      'zh-cn': '房地产开发',
    },
    description: {
      id: 'Hubungi EPBS untuk membahas kerja sama pengembangan properti atau menanyakan peluang sewa dan pembelian properti.',
      en: 'Contact EPBS to discuss a property development partnership or enquire about opportunities to rent or buy property.',
      'zh-cn': '欢迎联系 EPBS，洽谈房地产开发合作，或咨询物业租赁与购买机会。',
    },
    scope: null,
    cover: assets.clientResidence,
  },
];

export function getService(slug: string) {
  return services.find((service) => service.id === slug);
}
