import type { Localized, Locale } from '@/types/locale';
interface HomeSection {
  eyebrow: string;
  title: string;
  body: string;
}
interface HomeContent {
  hero: { lines: string[]; scroll: string };
  introduction: HomeSection;
  highlights: HomeSection & { items: { title: string; body: string }[] };
  expertise: HomeSection;
  projects: HomeSection & {
    pendingTitle: string;
    pendingBody: string;
    draftTitle: string;
    draftBody: string;
    progress: string;
    all: string;
  };
  approach: HomeSection & {
    pendingBody: string;
    approvedBody: string;
    steps: { title: string; body: string }[];
  };
  credentials: HomeSection & {
    items: { title: string; body: string }[];
  };
  contact: HomeSection & { action: string };
}
const content: Localized<HomeContent> = {
  en: {
    hero: {
      lines: ['Building Industry.', 'Shaping Progress.'],
      scroll: 'Discover EPBS',
    },
    introduction: {
      eyebrow: '02 / Introduction',
      title: 'Construction and development grounded in real work.',
      body: 'PT. Empat Putra Berlian Sejahtera (EPBS) is a construction and development company based in Mayong, Jepara. Founded in 2018, the company brings documented experience across industrial facilities and commercial buildings.',
    },
    highlights: {
      eyebrow: '03 / Company highlights',
      title: 'Built work across Central Java.',
      body: 'EPBS’s documented portfolio includes industrial construction, factory expansion, and commercial buildings in Jepara and Klaten.',
      items: [
        {
          title: '2018',
          body: 'The year PT. Empat Putra Berlian Sejahtera was founded.',
        },
        {
          title: 'Industrial & commercial',
          body: 'Documented factory construction, factory expansion, and commercial building work.',
        },
        {
          title: 'Jepara · Klaten',
          body: 'Project locations documented across Central Java.',
        },
      ],
    },
    expertise: {
      eyebrow: '04 / Expertise',
      title: 'Industrial scale. Commercial precision.',
      body: 'Documented EPBS capabilities cover factory construction, factory expansion, and commercial building work.',
    },
    projects: {
      eyebrow: '05 / Featured projects',
      title: 'Featured projects.',
      body: 'Explore documented industrial and commercial work from the EPBS portfolio.',
      pendingTitle: 'Project information is being prepared.',
      pendingBody:
        'Project details and photography will appear after verification and approval.',
      draftTitle: 'Project references, in view.',
      draftBody:
        'Development selection from the brief. All entries below are drafts; project relationships, details and imagery require approval.',
      progress: 'Project scene navigation',
      all: 'Explore all projects',
    },
    approach: {
      eyebrow: '06 / Work approach',
      title: 'From first brief to final handover.',
      body: 'A clear construction process, from understanding requirements through coordinated delivery.',
      approvedBody:
        'A clear construction process from the first conversation through final handover.',
      pendingBody:
        'Verified workflow information will be added after approval.',
      steps: [
        {
          title: 'Discovery',
          body: 'Understand requirements, site context, and project objectives.',
        },
        {
          title: 'Planning',
          body: 'Align scope, sequencing, and coordination before execution.',
        },
        {
          title: 'Construction',
          body: 'Manage the work with attention to quality, safety, and documentation.',
        },
        {
          title: 'Handover',
          body: 'Complete, review, and prepare the building for use.',
        },
      ],
    },
    credentials: {
      eyebrow: '07 / Credentials',
      title: 'A foundation clients can verify.',
      body: 'Founded in 2018, EPBS presents its legal foundation, documented work, and project record with clarity.',
      items: [
        {
          title: 'Founded as a legal entity',
          body: 'PT. Empat Putra Berlian Sejahtera was established in 2018.',
        },
        {
          title: 'Documented built work',
          body: 'Industrial and commercial projects are recorded in the company profile.',
        },
        {
          title: 'Central Java base',
          body: 'EPBS is based in Mayong, Jepara, with documented work in Jepara and Klaten.',
        },
      ],
    },
    contact: {
      eyebrow: '08 / Contact',
      title: 'Let’s discuss your project.',
      body: 'Tell us what you want to build. EPBS is ready to start the conversation about your industrial or commercial construction requirements.',
      action: 'Contact EPBS',
    },
  },
  id: {
    hero: {
      lines: ['Membangun Industri.', 'Menggerakkan Kemajuan.'],
      scroll: 'Kenali EPBS',
    },
    introduction: {
      eyebrow: '02 / Perkenalan',
      title: 'Konstruksi dan pengembangan yang berakar pada pekerjaan nyata.',
      body: 'PT. Empat Putra Berlian Sejahtera (EPBS) adalah perusahaan konstruksi dan pengembangan yang berbasis di Mayong, Jepara. Berdiri pada 2018, perusahaan memiliki pengalaman terdokumentasi pada fasilitas industri dan bangunan komersial.',
    },
    highlights: {
      eyebrow: '03 / Sorotan perusahaan',
      title: 'Karya terbangun di Jawa Tengah.',
      body: 'Portofolio EPBS yang terdokumentasi mencakup pembangunan industri, perluasan pabrik, dan bangunan komersial di Jepara dan Klaten.',
      items: [
        {
          title: '2018',
          body: 'Tahun berdirinya PT. Empat Putra Berlian Sejahtera.',
        },
        {
          title: 'Industri & komersial',
          body: 'Pembangunan pabrik, perluasan pabrik, dan bangunan komersial yang terdokumentasi.',
        },
        {
          title: 'Jepara · Klaten',
          body: 'Lokasi proyek yang terdokumentasi di Jawa Tengah.',
        },
      ],
    },
    expertise: {
      eyebrow: '04 / Keahlian',
      title: 'Skala industri. Presisi komersial.',
      body: 'Kapabilitas EPBS yang terdokumentasi mencakup pembangunan pabrik, perluasan pabrik, dan pekerjaan bangunan komersial.',
    },
    projects: {
      eyebrow: '05 / Proyek unggulan',
      title: 'Proyek unggulan.',
      body: 'Jelajahi pekerjaan industri dan komersial yang terdokumentasi dalam portofolio EPBS.',
      pendingTitle: 'Informasi proyek sedang dipersiapkan.',
      pendingBody:
        'Detail dan foto proyek akan ditampilkan setelah verifikasi dan persetujuan.',
      draftTitle: 'Referensi proyek dalam pandangan.',
      draftBody:
        'Pilihan pengembangan dari brief. Semua entri berikut adalah draf; hubungan proyek, detail, dan gambar memerlukan persetujuan.',
      progress: 'Navigasi adegan proyek',
      all: 'Jelajahi semua proyek',
    },
    approach: {
      eyebrow: '06 / Pendekatan kerja',
      title: 'Dari brief awal hingga serah terima.',
      body: 'Proses konstruksi yang jelas, mulai dari memahami kebutuhan hingga pelaksanaan yang terkoordinasi.',
      approvedBody:
        'Proses konstruksi yang jelas dari percakapan pertama hingga serah terima akhir.',
      pendingBody:
        'Informasi alur kerja terverifikasi akan ditambahkan setelah persetujuan.',
      steps: [
        {
          title: 'Eksplorasi',
          body: 'Memahami kebutuhan, konteks lokasi, dan tujuan proyek.',
        },
        {
          title: 'Perencanaan',
          body: 'Menyelaraskan lingkup, urutan kerja, dan koordinasi sebelum pelaksanaan.',
        },
        {
          title: 'Pelaksanaan',
          body: 'Mengelola pekerjaan dengan perhatian pada mutu, keselamatan, dan dokumentasi.',
        },
        {
          title: 'Serah terima',
          body: 'Menyelesaikan, meninjau, dan menyiapkan bangunan untuk digunakan.',
        },
      ],
    },
    credentials: {
      eyebrow: '07 / Kredensial',
      title: 'Fondasi yang dapat diverifikasi klien.',
      body: 'Berdiri pada 2018, EPBS menyampaikan fondasi hukum, pekerjaan terdokumentasi, dan rekam jejak proyeknya dengan jelas.',
      items: [
        {
          title: 'Berdiri sebagai badan hukum',
          body: 'PT. Empat Putra Berlian Sejahtera didirikan pada 2018.',
        },
        {
          title: 'Pekerjaan terdokumentasi',
          body: 'Proyek industri dan komersial tercatat dalam profil perusahaan.',
        },
        {
          title: 'Berbasis di Jawa Tengah',
          body: 'EPBS berbasis di Mayong, Jepara, dengan pekerjaan terdokumentasi di Jepara dan Klaten.',
        },
      ],
    },
    contact: {
      eyebrow: '08 / Kontak',
      title: 'Mari diskusikan proyek Anda.',
      body: 'Sampaikan apa yang ingin Anda bangun. EPBS siap memulai percakapan tentang kebutuhan konstruksi industri atau komersial Anda.',
      action: 'Hubungi EPBS',
    },
  },
  'zh-cn': {
    hero: {
      lines: ['建设产业空间，', '推动发展进程。'],
      scroll: '了解 EPBS',
    },
    introduction: {
      eyebrow: '02 / 公司介绍',
      title: '立足实际工程的建筑与开发。',
      body: 'PT. Empat Putra Berlian Sejahtera（EPBS）是一家位于哲帕拉马永的建筑与开发企业。公司成立于 2018 年，在工业设施及商业建筑方面拥有已记录的工程经验。',
    },
    highlights: {
      eyebrow: '03 / 公司要点',
      title: '中爪哇已建成的工程记录。',
      body: 'EPBS 已记录的项目作品包括哲帕拉与克拉滕的工业建设、厂房扩建和商业建筑。',
      items: [
        {
          title: '2018',
          body: 'PT. Empat Putra Berlian Sejahtera 成立年份。',
        },
        {
          title: '工业与商业',
          body: '已记录的工厂建设、厂房扩建及商业建筑工程。',
        },
        {
          title: '哲帕拉 · 克拉滕',
          body: '项目地点分布在中爪哇地区。',
        },
      ],
    },
    expertise: {
      eyebrow: '04 / 专业领域',
      title: '工业尺度。商业精度。',
      body: 'EPBS 已记录的业务能力涵盖工厂建设、厂房扩建及商业建筑工程。',
    },
    projects: {
      eyebrow: '05 / 精选项目',
      title: '精选项目。',
      body: '浏览 EPBS 项目作品中已记录的工业及商业工程。',
      pendingTitle: '项目信息正在准备中。',
      pendingBody: '项目详情及照片将在核实并批准后展示。',
      draftTitle: '聚焦项目参考。',
      draftBody:
        '以下为简报中的开发选稿。所有条目均为草稿；项目合作关系、详情及图片均须批准。',
      progress: '项目场景导航',
      all: '查看所有项目',
    },
    approach: {
      eyebrow: '06 / 工作方式',
      title: '从初次需求沟通到最终交付。',
      body: '清晰的建筑流程，从了解需求到协调实施与交付。',
      approvedBody: '从首次沟通到最终交付，整个过程清晰有序。',
      pendingBody: '经核实的工作流程将在批准后添加。',
      steps: [
        { title: '需求调研', body: '了解项目需求、场地条件与建设目标。' },
        {
          title: '规划协调',
          body: '在实施前协调工作范围、施工顺序与团队配合。',
        },
        {
          title: '施工实施',
          body: '注重质量、安全与现场记录，统筹推进工程建设。',
        },
        { title: '竣工交付', body: '完成并检查工程成果，支持建筑投入使用。' },
      ],
    },
    credentials: {
      eyebrow: '07 / 资质与记录',
      title: '可供客户核实的企业基础。',
      body: 'EPBS 成立于 2018 年，清晰呈现其法律主体、已记录工程与项目经验。',
      items: [
        {
          title: '依法成立的企业',
          body: 'PT. Empat Putra Berlian Sejahtera 于 2018 年成立。',
        },
        {
          title: '已记录的建设成果',
          body: '工业及商业项目已收录于公司资料。',
        },
        {
          title: '立足中爪哇',
          body: 'EPBS 位于哲帕拉马永，已记录的工程覆盖哲帕拉与克拉滕。',
        },
      ],
    },
    contact: {
      eyebrow: '08 / 联系我们',
      title: '欢迎洽谈您的项目。',
      body: '告诉我们您的建设需求。EPBS 愿与您就工业或商业建筑项目展开交流。',
      action: '联系 EPBS',
    },
  },
};
export function getHomeContent(locale: Locale) {
  return content[locale];
}
