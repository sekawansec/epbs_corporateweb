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
  expertise: HomeSection & { scenes: { title: string; body: string }[] };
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
  credentials: HomeSection & { items: string[]; pending: string };
  contact: HomeSection & { action: string };
  illustration: string;
}
const content: Localized<HomeContent> = {
  en: {
    hero: { lines: ['Structure.', 'With purpose.'], scroll: 'Discover EPBS' },
    introduction: {
      eyebrow: '02 / Introduction',
      title: 'Space to build what comes next.',
      body: 'PT. Empat Putra Berlian Sejahtera (EPBS). An introduction to our company and its industrial construction focus. Our full company story will follow editorial approval.',
    },
    highlights: {
      eyebrow: '03 / Company highlights',
      title: 'A clear point of departure.',
      body: 'Company identity and focus from the project brief. Verified performance figures will be added when available.',
      items: [
        { title: 'EPBS', body: 'PT. Empat Putra Berlian Sejahtera' },
        {
          title: 'Industrial construction',
          body: 'The company focus described in the brief.',
        },
        {
          title: 'Project references',
          body: 'Reference relationships and project details await verification.',
        },
      ],
    },
    expertise: {
      eyebrow: '04 / Expertise',
      title: 'An industrial perspective.',
      body: 'Illustrative visual studies for the expertise section. These draft scenes do not establish a verified service scope.',
      scenes: [
        {
          title: 'Industrial environments',
          body: 'Industrial construction is the focus described in the brief. The detailed service scope awaits EPBS approval.',
        },
        {
          title: 'Structure and scale',
          body: 'An architectural study for development. Technical capabilities and structural scope are pending verification.',
        },
        {
          title: 'Spaces for work',
          body: 'A spatial study for development. Approved application descriptions and imagery will be added later.',
        },
      ],
    },
    projects: {
      pendingTitle: 'Project information is being prepared.',
      pendingBody:
        'Project details and photography will appear after verification and approval.',
      eyebrow: '05 / Featured projects',
      title: 'Selected projects.',
      body: 'Explore verified featured projects.',
      draftTitle: 'Project references, in view.',
      draftBody:
        'Development selection from the brief. All entries below are drafts; project relationships, details and imagery require approval.',
      progress: 'Project scene navigation',
      all: 'Explore all projects',
    },
    approach: {
      pendingBody:
        'Verified workflow information will be added after approval.',
      approvedBody: 'Our work process, step by step.',
      eyebrow: '06 / Work approach',
      title: 'From brief to built space.',
      body: 'Proposed page structure, pending approval. These editorial stages are placeholders for EPBS’s verified workflow.',
      steps: [
        {
          title: 'Brief and scope',
          body: 'The approved briefing process and scope definition will be described here.',
        },
        {
          title: 'Plan and coordinate',
          body: 'The approved planning and coordination approach will be described here.',
        },
        {
          title: 'Build and hand over',
          body: 'The approved delivery and handover process will be described here.',
        },
      ],
    },
    credentials: {
      eyebrow: '07 / Credentials',
      title: 'Evidence before claims.',
      body: 'Company records and certifications will appear only after EPBS verification. No credentials are claimed in this development version.',
      items: ['Company documents', 'Certifications'],
      pending: 'Pending verified documents',
    },
    contact: {
      eyebrow: '08 / Contact',
      title: 'Let’s discuss what comes next.',
      body: 'Start with a conversation about your construction requirements. Verified contact channels will be published after approval.',
      action: 'Visit contact page',
    },
    illustration: 'Development illustration · Not project photography',
  },
  id: {
    hero: { lines: ['Struktur.', 'Dengan tujuan.'], scroll: 'Kenali EPBS' },
    introduction: {
      eyebrow: '02 / Perkenalan',
      title: 'Ruang untuk langkah berikutnya.',
      body: 'PT. Empat Putra Berlian Sejahtera (EPBS). Perkenalan perusahaan dan fokus konstruksi industrinya. Kisah lengkap perusahaan akan tersedia setelah persetujuan editorial.',
    },
    highlights: {
      eyebrow: '03 / Sorotan perusahaan',
      title: 'Titik awal yang jelas.',
      body: 'Identitas dan fokus perusahaan dari brief proyek. Angka kinerja terverifikasi akan ditambahkan saat tersedia.',
      items: [
        { title: 'EPBS', body: 'PT. Empat Putra Berlian Sejahtera' },
        {
          title: 'Konstruksi industri',
          body: 'Fokus perusahaan yang dijelaskan dalam brief.',
        },
        {
          title: 'Referensi proyek',
          body: 'Hubungan referensi dan detail proyek menunggu verifikasi.',
        },
      ],
    },
    expertise: {
      eyebrow: '04 / Keahlian',
      title: 'Perspektif industri.',
      body: 'Studi visual ilustratif untuk bagian keahlian. Adegan draf ini bukan pernyataan lingkup layanan terverifikasi.',
      scenes: [
        {
          title: 'Lingkungan industri',
          body: 'Konstruksi industri adalah fokus dalam brief. Lingkup layanan terperinci menunggu persetujuan EPBS.',
        },
        {
          title: 'Struktur dan skala',
          body: 'Studi arsitektur untuk pengembangan. Kemampuan teknis dan lingkup struktur menunggu verifikasi.',
        },
        {
          title: 'Ruang untuk berkarya',
          body: 'Studi ruang untuk pengembangan. Deskripsi penerapan dan gambar yang disetujui akan ditambahkan kemudian.',
        },
      ],
    },
    projects: {
      pendingTitle: 'Informasi proyek sedang dipersiapkan.',
      pendingBody:
        'Detail dan foto proyek akan ditampilkan setelah verifikasi dan persetujuan.',
      eyebrow: '05 / Proyek unggulan',
      title: 'Pilihan proyek.',
      body: 'Jelajahi proyek unggulan terverifikasi.',
      draftTitle: 'Referensi proyek dalam pandangan.',
      draftBody:
        'Pilihan pengembangan dari brief. Semua entri berikut adalah draf; hubungan proyek, detail, dan gambar memerlukan persetujuan.',
      progress: 'Navigasi adegan proyek',
      all: 'Jelajahi semua proyek',
    },
    approach: {
      pendingBody:
        'Informasi alur kerja terverifikasi akan ditambahkan setelah persetujuan.',
      approvedBody: 'Proses kerja kami, tahap demi tahap.',
      eyebrow: '06 / Pendekatan kerja',
      title: 'Dari brief menuju ruang terbangun.',
      body: 'Usulan struktur halaman, menunggu persetujuan. Tahap editorial ini adalah placeholder untuk alur kerja EPBS yang terverifikasi.',
      steps: [
        {
          title: 'Brief dan lingkup',
          body: 'Proses pengarahan dan penentuan lingkup yang disetujui akan dijelaskan di sini.',
        },
        {
          title: 'Rencana dan koordinasi',
          body: 'Pendekatan perencanaan dan koordinasi yang disetujui akan dijelaskan di sini.',
        },
        {
          title: 'Pembangunan dan serah terima',
          body: 'Proses pelaksanaan dan serah terima yang disetujui akan dijelaskan di sini.',
        },
      ],
    },
    credentials: {
      eyebrow: '07 / Kredensial',
      title: 'Bukti sebelum klaim.',
      body: 'Dokumen perusahaan dan sertifikasi hanya akan ditampilkan setelah verifikasi EPBS. Tidak ada klaim kredensial dalam versi pengembangan ini.',
      items: ['Dokumen perusahaan', 'Sertifikasi'],
      pending: 'Menunggu dokumen terverifikasi',
    },
    contact: {
      eyebrow: '08 / Kontak',
      title: 'Mari bicarakan langkah berikutnya.',
      body: 'Mulai percakapan tentang kebutuhan konstruksi Anda. Saluran kontak terverifikasi akan diterbitkan setelah persetujuan.',
      action: 'Kunjungi halaman kontak',
    },
    illustration: 'Ilustrasi pengembangan · Bukan foto proyek',
  },
  'zh-cn': {
    hero: { lines: ['构筑空间。', '承载愿景。'], scroll: '了解 EPBS' },
    introduction: {
      eyebrow: '02 / 公司介绍',
      title: '为下一步留出空间。',
      body: 'PT. Empat Putra Berlian Sejahtera（EPBS）。了解公司及其工业建筑业务方向。完整的公司介绍将在编辑批准后发布。',
    },
    highlights: {
      eyebrow: '03 / 公司要点',
      title: '清晰的起点。',
      body: '以下公司身份及业务方向来自项目简报。经核实的业绩数据将在提供后添加。',
      items: [
        { title: 'EPBS', body: 'PT. Empat Putra Berlian Sejahtera' },
        { title: '工业建筑', body: '项目简报中描述的公司业务方向。' },
        { title: '项目参考', body: '参考合作关系及项目详情有待核实。' },
      ],
    },
    expertise: {
      eyebrow: '04 / 专业领域',
      title: '工业视角。',
      body: '专业领域部分的视觉示意研究。这些草稿场景并不代表已核实的服务范围。',
      scenes: [
        {
          title: '工业环境',
          body: '工业建筑是简报中描述的业务方向。详细服务范围有待 EPBS 批准。',
        },
        {
          title: '结构与尺度',
          body: '开发用建筑研究。技术能力及结构服务范围有待核实。',
        },
        {
          title: '工作空间',
          body: '开发用空间研究。获批的应用说明及图片将在之后添加。',
        },
      ],
    },
    projects: {
      pendingTitle: '项目信息正在准备中。',
      pendingBody: '项目详情及照片将在核实并批准后展示。',
      eyebrow: '05 / 精选项目',
      title: '项目精选。',
      body: '探索已核实的精选项目。',
      draftTitle: '聚焦项目参考。',
      draftBody:
        '以下为简报中的开发选稿。所有条目均为草稿；项目合作关系、详情及图片均须批准。',
      progress: '项目场景导航',
      all: '查看所有项目',
    },
    approach: {
      pendingBody: '经核实的工作流程将在批准后添加。',
      approvedBody: '逐步了解我们的工作流程。',
      eyebrow: '06 / 工作方式',
      title: '从简报到建筑空间。',
      body: '此为有待批准的页面结构建议。这些编辑阶段仅为 EPBS 经核实工作流程的占位内容。',
      steps: [
        {
          title: '简报与范围',
          body: '获批的需求沟通及范围界定流程将在此说明。',
        },
        { title: '规划与协调', body: '获批的规划及协调方式将在此说明。' },
        { title: '建造与交付', body: '获批的实施及交付流程将在此说明。' },
      ],
    },
    credentials: {
      eyebrow: '07 / 资质',
      title: '先有证据，再作陈述。',
      body: '公司文件及认证仅在 EPBS 核实后展示。此开发版本不作任何资质声明。',
      items: ['公司文件', '认证证书'],
      pending: '等待经核实的文件',
    },
    contact: {
      eyebrow: '08 / 联系我们',
      title: '一起探讨下一步。',
      body: '从交流您的建筑需求开始。经核实的联系渠道将在批准后公布。',
      action: '前往联系页面',
    },
    illustration: '开发用插图 · 非项目照片',
  },
};
export function getHomeContent(locale: Locale) {
  return content[locale];
}
