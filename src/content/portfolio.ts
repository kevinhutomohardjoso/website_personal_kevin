export interface ProfileLink {
  label: string;
  platform: "github" | "instagram" | "youtube" | "telegram" | "whatsapp" | "email";
  displayValue: string;
  url: string;
}

export interface Profile {
  name: string;
  shortName: string;
  headline: string;
  roleLabel: string;
  summary: string;
  editorialQuote: string;
  portraitOriginal: string | null;
  portraitCutout: string | null;
  locationPublic: string | null;
  email: string | null;
  phone: string | null;
  whatsapp: string | null;
  telegram: string | null;
  links: ProfileLink[];
}

export interface ExperienceItem {
  id: string;
  indexLabel: string;
  company: string;
  role: string;
  periodLabel: string;
  description: string[];
  sortOrder: number;
}

export interface SkillGroup {
  id: string;
  category: string;
  items: string[];
  sortOrder: number;
}

export interface EducationItem {
  id: string;
  institution: string;
  qualification: string;
  periodLabel: string;
}

export interface CertificationItem {
  id: string;
  name: string;
  issuer?: string;
  dateLabel?: string;
  credentialUrl?: string;
}

export interface SoftwareToolItem {
  id: string;
  name: string;
  role: string;
  category: "Data, Dokumen & Formulir" | "Desain, Web & Pengembangan";
  brandKey:
    | "excel"
    | "word"
    | "sheets"
    | "forms"
    | "illustrator"
    | "coreldraw"
    | "vercel"
    | "antigravity";
}

export interface GitHubRepoItem {
  id: string;
  name: string;
  description: string;
  repoUrl: string;
  language: string | null;
}

export interface VercelProjectItem {
  id: string;
  name: string;
  description: string;
  liveUrl: string;
  stack: string;
  previewImage?: string;
}

export const vercelProfileUrl = "https://vercel.com/vinn-art";

export const vercelProjectsData: VercelProjectItem[] = [
  {
    id: "turnamen-pubg-v2",
    name: "Turnamen PUBG v2",
    description:
      "Aplikasi web publik yang dikembangkan dengan Next.js & TypeScript dan dideploy melalui Vercel.",
    liveUrl: "https://turnamen-pubg-v2.vercel.app",
    stack: "NEXTJS · Vercel",
  },
];

export const profileData: Profile = {
  name: "Kevin Hutomo Hardjoso",
  shortName: "KH",
  headline:
    "Menerjemahkan data operasional menjadi strategi penagihan terukur, pelaporan presisi, dan koordinasi tim yang mencapai target.",
  roleLabel: "Administrasi · Pengelolaan Data · Operasional",
  summary:
    "Profesional dengan pengalaman di bidang administrasi, pengelolaan data, penagihan, monitoring operasional, dan penjualan. Memiliki rekam jejak kerja di FIFGROUP dan Coca-Cola Amatil Indonesia. Terampil melakukan rekapitulasi data, menyusun laporan harian dan bulanan, menganalisis data, serta mengoordinasikan pelaksanaan pekerjaan dengan ketelitian dan tanggung jawab.",
  editorialQuote:
    "Ketelitian data bukan sekadar angka—ia adalah fondasi keputusan dan eksekusi tim yang tepat sasaran.",
  portraitOriginal: "/images/kevin-original.png",
  portraitCutout: "/images/kevin-cutiut.png",
  locationPublic: null,
  email: "kevinhutomohardjoso@gmail.com",
  phone: "081334023607",
  whatsapp: "081334023607",
  telegram: "081334023607",
  links: [
    {
      label: "WhatsApp",
      platform: "whatsapp",
      displayValue: "0813-3402-3607",
      url: "https://wa.me/6281334023607",
    },
    {
      label: "Telegram",
      platform: "telegram",
      displayValue: "0813-3402-3607",
      url: "https://t.me/+6281334023607",
    },
    {
      label: "Email",
      platform: "email",
      displayValue: "kevinhutomohardjoso@gmail.com",
      url: "mailto:kevinhutomohardjoso@gmail.com",
    },
    {
      label: "GitHub",
      platform: "github",
      displayValue: "github.com/kevinhutomohardjoso",
      url: "https://github.com/kevinhutomohardjoso",
    },
    {
      label: "Instagram",
      platform: "instagram",
      displayValue: "@vinnart28",
      url: "https://www.instagram.com/vinnart28/",
    },
    {
      label: "YouTube",
      platform: "youtube",
      displayValue: "@kevinhardjoso2801",
      url: "https://www.youtube.com/@kevinhardjoso2801",
    },
  ],
};

export const heroHighlights = [
  { value: "4+ Tahun", label: "Operasional & Penagihan (2020–Kini)" },
  { value: "Koordinator Tim", label: "Operasional, Data & Penagihan" },
  { value: "Daily Report", label: "Analisis & Rekapitulasi Data" },
];

export const experienceData: ExperienceItem[] = [
  {
    id: "exp-driver-online",
    indexLabel: "01",
    company: "Driver Online",
    role: "Driver Online dan Layanan Delivery",
    periodLabel: "Mei 2025 – Sekarang",
    sortOrder: 1,
    description: [
      "Memberikan layanan transportasi dan pengiriman barang dengan mengutamakan ketepatan waktu.",
      "Mengelola aktivitas operasional harian secara mandiri.",
      "Memastikan pesanan dan kebutuhan pelanggan ditangani sesuai instruksi.",
      "Menjaga komunikasi dan kualitas pelayanan kepada pelanggan.",
    ],
  },
  {
    id: "exp-fif-coordinator",
    indexLabel: "02",
    company: "PT Federal International Finance (FIFGROUP)",
    role: "Coordinator Remedial (Operation)",
    periodLabel: "Januari 2024 – April 2025",
    sortOrder: 2,
    description: [
      "Menyusun strategi dan rencana kerja (Grand Design) untuk mendukung pencapaian target penagihan.",
      "Mengoordinasikan, mendelegasikan, dan memonitor pelaksanaan tugas tim dalam menangani konsumen dengan keterlambatan pembayaran hingga 3 bulan.",
      "Mengevaluasi perkembangan aktivitas penagihan dan memastikan pelaksanaan pekerjaan sesuai target.",
      "Menyusun laporan perkembangan kegiatan secara harian dan bulanan.",
    ],
  },
  {
    id: "exp-fif-admin",
    indexLabel: "03",
    company: "PT Federal International Finance (FIFGROUP)",
    role: "Admin & Remedial Office Collector",
    periodLabel: "Agustus 2021 – Januari 2024",
    sortOrder: 3,
    description: [
      "Melakukan rekapitulasi dan pengolahan data untuk mendukung kebutuhan operasional.",
      "Membantu menganalisis data sebagai bahan evaluasi dan pengambilan keputusan.",
      "Menangani kebutuhan serta pertanyaan konsumen secara langsung di kantor.",
      "Menyusun dan memperbarui laporan aktivitas harian (Daily Report).",
      "Melaksanakan kegiatan administrasi dan penagihan kepada konsumen.",
    ],
  },
  {
    id: "exp-ccai-md",
    indexLabel: "04",
    company: "PT Coca-Cola Amatil Indonesia",
    role: "MD & Sales TO",
    periodLabel: "Oktober 2020 – Agustus 2021",
    sortOrder: 4,
    description: [
      "Melaksanakan aktivitas penjualan dan menawarkan produk kepada konsumen.",
      "Menata display produk untuk menjaga kerapian dan daya tarik area penjualan.",
      "Memeriksa ketersediaan, kondisi, dan tanggal kedaluwarsa produk.",
      "Memastikan kelengkapan barang serta melaporkan kondisi produk kepada pihak terkait.",
      "Mengelola permintaan dan pencatatan pesanan konsumen.",
    ],
  },
];

export const skillGroupsData: SkillGroup[] = [
  {
    id: "skill-data-admin",
    category: "Administrasi & Pengelolaan Data",
    sortOrder: 1,
    items: [
      "Administrasi dan Pengelolaan Data",
      "Rekapitulasi dan Pelaporan Data",
      "Analisis Data",
      "Microsoft Excel",
      "Microsoft Office",
      "Google Sheets",
    ],
  },
  {
    id: "skill-ops-coord",
    category: "Operasional & Koordinasi",
    sortOrder: 2,
    items: [
      "Monitoring Operasional",
      "Koordinasi Tim",
      "Pelayanan Konsumen",
      "Problem Solving",
      "Manajemen Waktu",
      "Ketelitian dan Tanggung Jawab",
    ],
  },
];

export const educationData: EducationItem[] = [
  {
    id: "edu-pkbm",
    institution: "PKBM Asy-Syifa",
    qualification: "Pendidikan Kesetaraan Paket C (SMA/Sederajat)",
    periodLabel: "Desember 2019",
  },
];

export const certificationData: CertificationItem[] = [
  {
    id: "cert-sppi",
    name: "SPPI",
    issuer: "Sertifikasi Profesi Pembiayaan Indonesia",
  },
];

export const githubUsername = "kevinhutomohardjoso";

export const fallbackGithubReposData: GitHubRepoItem[] = [
  {
    id: "turnamenPUBGbyVinnArt",
    name: "turnamenPUBGbyVinnArt",
    description:
      "Repositori publik TypeScript untuk aplikasi web Turnamen PUBG by VinnArt.",
    repoUrl: "https://github.com/kevinhutomohardjoso/turnamenPUBGbyVinnArt",
    language: "TypeScript",
  },
];

export const softwareToolsData: SoftwareToolItem[] = [
  {
    id: "tool-excel",
    name: "Microsoft Excel",
    role: "Rekapitulasi & Analisis Data",
    category: "Data, Dokumen & Formulir",
    brandKey: "excel",
  },
  {
    id: "tool-word",
    name: "Microsoft Word",
    role: "Dokumentasi & Administrasi",
    category: "Data, Dokumen & Formulir",
    brandKey: "word",
  },
  {
    id: "tool-sheets",
    name: "Google Sheets",
    role: "Pelaporan & Kolaborasi Data",
    category: "Data, Dokumen & Formulir",
    brandKey: "sheets",
  },
  {
    id: "tool-forms",
    name: "Google Forms",
    role: "Survei & Pengumpulan Data",
    category: "Data, Dokumen & Formulir",
    brandKey: "forms",
  },
  {
    id: "tool-illustrator",
    name: "Adobe Illustrator",
    role: "Desain Vektor & Visual",
    category: "Desain, Web & Pengembangan",
    brandKey: "illustrator",
  },
  {
    id: "tool-coreldraw",
    name: "CorelDRAW",
    role: "Desain Grafis & Vektor",
    category: "Desain, Web & Pengembangan",
    brandKey: "coreldraw",
  },
  {
    id: "tool-vercel",
    name: "Vercel",
    role: "Deployment & Hosting Web",
    category: "Desain, Web & Pengembangan",
    brandKey: "vercel",
  },
  {
    id: "tool-antigravity",
    name: "Antigravity",
    role: "AI Agentic Development",
    category: "Desain, Web & Pengembangan",
    brandKey: "antigravity",
  },
];
