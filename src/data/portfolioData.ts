export interface SkillItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  miceExample: string;
  tone: 'sky' | 'green' | 'orange';
}

export interface ExperienceItem {
  id: string;
  title: string;
  year: string;
  location: string;
  category: 'akademik' | 'internasional';
  categoryLabel: string;
  role: string;
  summary: string;
  highlights: string[];
  takeaway: string;
  imageSrc: string;
  imageAlt: string;
  tone: 'sky' | 'orange';
}

export const PROFILE = {
  name: 'Nadia Sandriana',
  role: 'Mahasiswa MICE',
  institution: 'Politeknik Negeri Jakarta',
  heroHeadline: 'Halo, saya Nadia Sandriana.',
  heroIntro:
    'Mahasiswa MICE di Politeknik Negeri Jakarta yang menyukai perencanaan acara yang rapi, komunikasi yang hangat, dan kolaborasi tim yang menyenangkan.',
  heroImage: '/src/assets/images/hero_nadia_mice_1795753722759.jpg',
  heroImageAlt:
    'Nadia Sandriana di aula konvensi modern yang cerah sambil membawa papan catatan kegiatan acara',
  email: 'nadiasandriana@gmail.com',
  instagramHandle: '@nadiasandriana',
  instagramUrl: 'https://instagram.com/nadiasandriana',
};

export const HERO_HIGHLIGHTS = [
  {
    label: 'Program Studi',
    value: 'MICE · Politeknik Negeri Jakarta',
    barClass: 'bg-sky-400',
  },
  {
    label: 'Fokus Keahlian',
    value: 'Komunikasi, Tim & Solusi',
    barClass: 'bg-amber-400',
  },
  {
    label: 'Pengalaman 2026',
    value: 'Kuliah Umum & Shanghai Expo',
    barClass: 'bg-emerald-400',
  },
  {
    label: 'Pendekatan Kerja',
    value: 'Tenang, Terstruktur & Ramah',
    barClass: 'bg-orange-400',
  },
];

export const ABOUT_PRINCIPLES = [
  {
    title: 'Perencanaan Rapi',
    detail:
      'Menyusun alur acara, jadwal teknis, dan pembagian tugas secara sistematis agar setiap tahapan mudah diikuti tim.',
    surfaceClass: 'bg-[#F0F9FF] border-sky-200',
    dotClass: 'bg-sky-500',
  },
  {
    title: 'Suasana Positif',
    detail:
      'Menjaga energi kerja yang ceria sekaligus tenang, sehingga koordinasi lintas divisi tetap nyaman di bawah tenggat waktu.',
    surfaceClass: 'bg-[#FEFCE8] border-amber-200',
    dotClass: 'bg-amber-500',
  },
  {
    title: 'Responsif di Lapangan',
    detail:
      'Terbiasa mendengarkan kebutuhan peserta maupun mitra acara secara cermat dan menindaklanjuti kendala dengan cepat.',
    surfaceClass: 'bg-[#ECFDF5] border-emerald-200',
    dotClass: 'bg-emerald-500',
  },
];

export const SKILLS: SkillItem[] = [
  {
    id: 'communication',
    title: 'Communication',
    subtitle: 'Komunikasi Efektif',
    description:
      'Menyampaikan informasi dengan jelas, ramah, dan terstruktur kepada panitia, narasumber, maupun pengunjung acara.',
    miceExample:
      'Menyusun pengarahan singkat (briefing) sebelum acara dimulai serta menjembatani koordinasi antara pihak pembicara, tim teknis, dan peserta.',
    tone: 'sky',
  },
  {
    id: 'teamwork',
    title: 'Team Work',
    subtitle: 'Kerja Sama Tim',
    description:
      'Bekerja selaras bersama berbagai divisi, saling mendukung saat jadwal padat, dan menjaga kekompakan tim hingga acara selesai.',
    miceExample:
      'Berkolaborasi aktif dalam pembagian peran registrasi, pendampingan tamu, dan transisi sesi panggung agar alur kegiatan berjalan mulus.',
    tone: 'green',
  },
  {
    id: 'problem-solving',
    title: 'Problem Solving',
    subtitle: 'Pemecahan Masalah',
    description:
      'Tetap tenang ketika menghadapi perubahan situasi di lapangan dan segera merumuskan langkah alternatif yang praktis.',
    miceExample:
      'Menyesuaikan alur antrean peserta atau perubahan jadwal teknis secara sigap tanpa mengganggu kenyamanan audiens utama.',
    tone: 'orange',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'kuliah-umum-mice-2026',
    title: 'Kuliah Umum MICE 2026',
    year: '2026',
    location: 'Politeknik Negeri Jakarta',
    category: 'akademik',
    categoryLabel: 'Seminar Akademik',
    role: 'Sponsorship',
    summary:
      'Berperan di divisi Sponsorship pada Kuliah Umum MICE 2026 untuk membangun kerja sama dengan mitra pendukung serta memastikan pemenuhan hak dan publikasi sponsor berjalan rapi.',
    highlights: [
      'Menyusun penawaran kerja sama dan menjalin komunikasi profesional bersama calon sponsor serta mitra pendukung acara.',
      'Melakukan koordinasi lintas divisi untuk memastikan penempatan logo, materi promosi, dan sesi apresiasi sponsor sesuai kesepakatan.',
      'Menjaga hubungan baik dan pelaporan pasca-acara kepada mitra agar kerja sama berkelanjutan tetap terjaga.',
    ],
    takeaway:
      'Mengasah komunikasi persuasif, ketelitian dalam mengelola kesepakatan mitra, serta tanggung jawab menjaga kepercayaan pihak eksternal.',
    imageSrc: '/src/assets/images/exp_kuliah_umum_mice_1795753723436.jpg',
    imageAlt:
      'Suasana ruang auditorium modern yang cerah saat kegiatan Kuliah Umum MICE 2026 berlangsung',
    tone: 'sky',
  },
  {
    id: 'shanghai-fair-expo-2026',
    title: 'Shanghai Fair Expo 2026',
    year: '2026',
    location: 'Shanghai, Tiongkok',
    category: 'internasional',
    categoryLabel: 'Pameran Internasional',
    role: 'Business Matching',
    summary:
      'Terlibat dalam program Business Matching di Shanghai Fair Expo 2026 untuk menjembatani pertemuan terarah antara peserta pameran (exhibitor) dan calon mitra bisnis internasional.',
    highlights: [
      'Membantu pemetaan kebutuhan mitra serta penjadwalan sesi pertemuan bisnis antara exhibitor dan buyer potensial secara teratur.',
      'Memfasilitasi komunikasi awal yang ramah dan informatif agar pertemuan di area business matching berlangsung nyaman dan produktif.',
      'Berkoordinasi cepat dengan tim operasional pameran ketika terjadi penyesuaian jadwal maupun ketersediaan ruang pertemuan.',
    ],
    takeaway:
      'Memperluas pengalaman komunikasi lintas budaya sekaligus melatih ketenangan dalam mengelola jadwal pertemuan bisnis berskala internasional.',
    imageSrc: '/src/assets/images/exp_shanghai_expo_1795753724404.jpg',
    imageAlt:
      'Area pameran internasional Shanghai Fair Expo 2026 beratap kaca terang dengan stan berwarna jingga, kuning, dan hijau',
    tone: 'orange',
  },
];
