import {useState, type FormEvent} from 'react';
import {
  Menu,
  X,
  ArrowUpRight,
  Mail,
  Instagram,
  Copy,
  Check,
  ChevronDown,
  ChevronUp,
  Send,
  MessageSquare,
  Users,
  Lightbulb,
} from 'lucide-react';
import {
  PROFILE,
  HERO_HIGHLIGHTS,
  ABOUT_PRINCIPLES,
  SKILLS,
  EXPERIENCES,
  type ExperienceItem,
  type SkillItem,
} from './data/portfolioData';
import {ResilientImage} from './components/ResilientImage';
import {ExperienceModal} from './components/ExperienceModal';

type ExperienceFilter = 'semua' | 'akademik' | 'internasional';

const NAV_LINKS = [
  {href: '#tentang', label: 'Tentang'},
  {href: '#keahlian', label: 'Keahlian'},
  {href: '#pengalaman', label: 'Pengalaman'},
  {href: '#kontak', label: 'Kontak'},
];

const SKILL_ICON_MAP: Record<SkillItem['id'], typeof MessageSquare> = {
  communication: MessageSquare,
  teamwork: Users,
  'problem-solving': Lightbulb,
};

const SKILL_TONE_STYLES: Record<
  SkillItem['tone'],
  {
    headerBg: string;
    border: string;
    iconWrap: string;
    accentText: string;
    exampleBg: string;
  }
> = {
  sky: {
    headerBg: 'bg-[#F0F9FF]',
    border: 'border-sky-200',
    iconWrap: 'bg-sky-100 text-sky-800',
    accentText: 'text-sky-800',
    exampleBg: 'bg-[#F0F9FF] border-sky-200',
  },
  green: {
    headerBg: 'bg-[#ECFDF5]',
    border: 'border-emerald-200',
    iconWrap: 'bg-emerald-100 text-emerald-800',
    accentText: 'text-emerald-800',
    exampleBg: 'bg-[#ECFDF5] border-emerald-200',
  },
  orange: {
    headerBg: 'bg-[#FFF7ED]',
    border: 'border-orange-200',
    iconWrap: 'bg-amber-100 text-orange-900',
    accentText: 'text-orange-800',
    exampleBg: 'bg-[#FEFCE8] border-amber-200',
  },
};

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [expandedSkillId, setExpandedSkillId] = useState<string | null>('communication');
  const [experienceFilter, setExperienceFilter] = useState<ExperienceFilter>('semua');
  const [selectedExperience, setSelectedExperience] = useState<ExperienceItem | null>(null);
  const [emailCopied, setEmailCopied] = useState(false);

  const [senderName, setSenderName] = useState('');
  const [senderSubject, setSenderSubject] = useState('');
  const [senderMessage, setSenderMessage] = useState('');
  const [composerFeedback, setComposerFeedback] = useState('');

  const filteredExperiences = EXPERIENCES.filter((item) =>
    experienceFilter === 'semua' ? true : item.category === experienceFilter
  );

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setEmailCopied(true);
      window.setTimeout(() => setEmailCopied(false), 2500);
    } catch {
      setEmailCopied(false);
    }
  };

  const handleToggleSkill = (id: string) => {
    setExpandedSkillId((prev) => (prev === id ? null : id));
  };

  const handleComposerSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const cleanName = senderName.trim();
    const cleanSubject = senderSubject.trim() || 'Sapaan dari Website Pribadi';
    const cleanBody = senderMessage.trim();

    if (!cleanName || !cleanBody) {
      setComposerFeedback('Mohon isi nama dan pesan terlebih dahulu.');
      return;
    }

    const fullBody = `Halo Nadia,\n\n${cleanBody}\n\nSalam,\n${cleanName}`;
    const mailtoUrl = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      cleanSubject
    )}&body=${encodeURIComponent(fullBody)}`;

    setComposerFeedback('Membuka aplikasi email dengan pesan yang sudah disiapkan.');
    window.location.href = mailtoUrl;
  };

  return (
    <div id="pembuka" className="min-h-screen bg-[#FAFBFD] text-slate-900">
      {/* Sticky Top Bar — strict 3-zone contract & <= 15% mobile height */}
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-[#FAFBFD]/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#pembuka"
            className="font-display shrink-0 whitespace-nowrap text-lg font-bold tracking-tight text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-600"
          >
            {PROFILE.name}
          </a>

          {/* Zone 2: 4 single-line navigation links (desktop) */}
          <nav
            aria-label="Navigasi utama"
            className="hidden items-center gap-7 md:flex"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="shrink-0 whitespace-nowrap text-sm font-medium text-slate-600 underline-offset-4 transition-colors duration-150 hover:text-slate-900 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-600"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: 1 Primary Action (desktop) + Mobile Drawer Toggle */}
          <div className="flex shrink-0 items-center">
            <a
              href="#kontak"
              className="hidden min-h-[40px] shrink-0 items-center justify-center whitespace-nowrap rounded-lg bg-[#C2410C] px-4 py-2 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#9A3412] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600 md:inline-flex"
            >
              Hubungi Saya
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((open) => !open)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-800 transition-colors duration-150 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600 md:hidden"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu Drawer */}
        {mobileMenuOpen && (
          <nav
            id="mobile-nav-drawer"
            aria-label="Navigasi seluler"
            className="border-t border-slate-200 bg-white px-4 py-4 md:hidden"
          >
            <div className="flex flex-col space-y-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium text-slate-700 transition-colors duration-150 hover:bg-sky-50 hover:text-slate-900"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#kontak"
                onClick={() => setMobileMenuOpen(false)}
                className="mt-2 flex min-h-[44px] items-center justify-center rounded-lg bg-[#C2410C] px-4 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#9A3412]"
              >
                Hubungi Saya
              </a>
            </div>
          </nav>
        )}
      </header>

      <main>
        {/* 1. Pembuka (Hero Split) */}
        <section className="mx-auto max-w-6xl px-4 pt-10 pb-12 sm:px-6 sm:pt-14 sm:pb-16 lg:px-8 lg:pt-16">
          <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Left Column: Typography & CTA */}
            <div className="flex flex-col justify-center lg:col-span-7">
              <p className="text-sm font-medium text-sky-800">
                {PROFILE.role} <span aria-hidden="true">·</span> {PROFILE.institution}
              </p>

              <h1 className="font-display mt-3 max-w-2xl text-4xl font-bold tracking-tight text-balance text-slate-900 sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
                {PROFILE.heroHeadline}
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
                {PROFILE.heroIntro}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3 sm:gap-4">
                <a
                  href="#pengalaman"
                  className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#C2410C] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#9A3412] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600"
                >
                  <span>Lihat Pengalaman</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="#tentang"
                  className="inline-flex min-h-[44px] shrink-0 items-center justify-center whitespace-nowrap rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 transition-colors duration-150 hover:border-sky-300 hover:bg-[#F0F9FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700"
                >
                  Kenali Saya
                </a>
              </div>
            </div>

            {/* Right Column: Editorial Hero Visual */}
            <div className="lg:col-span-5">
              <div className="h-full overflow-hidden rounded-2xl border border-sky-200/80 bg-[#F0F9FF]">
                <ResilientImage
                  src={PROFILE.heroImage}
                  alt={PROFILE.heroImageAlt}
                  fallbackTitle={PROFILE.name}
                  fallbackTone="sky"
                  className="aspect-[4/3] w-full object-cover object-top lg:h-full lg:aspect-auto"
                />
              </div>
            </div>
          </div>

          {/* 4-Column Summary Strip below Hero Split */}
          <div className="mt-10 grid grid-cols-1 gap-4 border-t border-slate-200 pt-8 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4">
            {HERO_HIGHLIGHTS.map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5"
              >
                <div className={`mb-3 h-1 w-10 rounded-full ${item.barClass}`} aria-hidden="true" />
                <p className="text-xs font-medium text-slate-500">{item.label}</p>
                <p className="font-display mt-1 text-sm font-semibold text-slate-900 sm:text-base">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 2. Tentang Saya */}
        <section
          id="tentang"
          className="border-t border-slate-200/80 bg-white py-14 sm:py-20"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-4">
                <p className="text-sm font-semibold text-emerald-700">Tentang Saya</p>
                <h2 className="font-display mt-2 text-2xl font-bold tracking-tight text-balance text-slate-900 sm:text-3xl">
                  Ceria dalam berinteraksi, tenang dan rapi saat mengelola acara.
                </h2>
              </div>

              <div className="lg:col-span-8">
                <div className="space-y-4 text-base leading-relaxed text-slate-600">
                  <p>
                    Sebagai mahasiswa Program Studi MICE (Meetings, Incentives, Conferences, and
                    Exhibitions) di Politeknik Negeri Jakarta, saya menikmati proses menyusun sebuah
                    kegiatan dari tahap ide hingga pelaksanaan di lokasi. Bagi saya, acara yang
                    berkesan selalu berawal dari persiapan yang tertata rapi dan komunikasi yang
                    jelas antaranggota tim.
                  </p>
                  <p>
                    Saya terbiasa menjaga suasana kerja tetap positif, ramah kepada tamu maupun
                    rekan panitia, sekaligus tetap tenang saat harus mengambil keputusan praktis di
                    tengah dinamika lapangan. Kombinasi tersebut membantu saya berkontribusi secara
                    konsisten di kegiatan kampus maupun forum berskala internasional.
                  </p>
                </div>

                <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
                  {ABOUT_PRINCIPLES.map((principle) => (
                    <div
                      key={principle.title}
                      className={`rounded-xl border p-5 ${principle.surfaceClass}`}
                    >
                      <div className="flex items-center gap-2">
                        <span
                          className={`h-2.5 w-2.5 shrink-0 rounded-sm ${principle.dotClass}`}
                          aria-hidden="true"
                        />
                        <h3 className="font-display text-base font-semibold text-slate-900">
                          {principle.title}
                        </h3>
                      </div>
                      <p className="mt-2.5 text-sm leading-relaxed text-slate-700">
                        {principle.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Keahlian */}
        <section
          id="keahlian"
          className="border-t border-slate-200/80 bg-[#FAFBFD] py-14 sm:py-20"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-amber-700">Keahlian Utama</p>
              <h2 className="font-display mt-2 text-2xl font-bold tracking-tight text-balance text-slate-900 sm:text-3xl">
                Tiga kekuatan inti dalam kerja tim dan koordinasi MICE.
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                Ketuk setiap kartu keahlian untuk melihat contoh penerapannya dalam perencanaan dan
                pelaksanaan acara.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
              {SKILLS.map((skill) => {
                const IconComponent = SKILL_ICON_MAP[skill.id];
                const style = SKILL_TONE_STYLES[skill.tone];
                const isExpanded = expandedSkillId === skill.id;

                return (
                  <article
                    key={skill.id}
                    className={`flex flex-col justify-between overflow-hidden rounded-2xl border bg-white ${style.border}`}
                  >
                    <div>
                      <div className={`border-b px-5 py-5 ${style.headerBg} ${style.border}`}>
                        <div className="flex items-center justify-between gap-3">
                          <div
                            className={`flex h-10 w-10 items-center justify-center rounded-xl ${style.iconWrap}`}
                          >
                            <IconComponent className="h-5 w-5" aria-hidden="true" />
                          </div>
                          <span className={`text-xs font-semibold ${style.accentText}`}>
                            {skill.subtitle}
                          </span>
                        </div>
                        <h3 className="font-display mt-4 text-xl font-bold tracking-tight text-slate-900">
                          {skill.title}
                        </h3>
                      </div>

                      <div className="p-5">
                        <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
                          {skill.description}
                        </p>

                        {isExpanded && (
                          <div className={`mt-4 rounded-xl border p-4 ${style.exampleBg}`}>
                            <p className="text-xs font-semibold text-slate-700">
                              Penerapan di MICE
                            </p>
                            <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                              {skill.miceExample}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="border-t border-slate-100 px-5 py-3.5">
                      <button
                        type="button"
                        onClick={() => handleToggleSkill(skill.id)}
                        aria-expanded={isExpanded}
                        className="inline-flex min-h-[44px] w-full items-center justify-between rounded-lg px-2 text-sm font-semibold text-slate-800 transition-colors duration-150 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600"
                      >
                        <span>
                          {isExpanded ? 'Sembunyikan contoh' : 'Lihat contoh penerapan'}
                        </span>
                        {isExpanded ? (
                          <ChevronUp className="h-4 w-4 text-slate-500" aria-hidden="true" />
                        ) : (
                          <ChevronDown className="h-4 w-4 text-slate-500" aria-hidden="true" />
                        )}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 4. Pengalaman */}
        <section
          id="pengalaman"
          className="border-t border-slate-200/80 bg-white py-14 sm:py-20"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-xl">
                <p className="text-sm font-semibold text-orange-700">Pengalaman</p>
                <h2 className="font-display mt-2 text-2xl font-bold tracking-tight text-balance text-slate-900 sm:text-3xl">
                  Rekam jejak kegiatan MICE di tahun 2026.
                </h2>
              </div>

              {/* Interactive Filter Control */}
              <div
                role="group"
                aria-label="Saring pengalaman berdasarkan kategori"
                className="inline-flex w-fit items-center gap-1 rounded-xl border border-slate-200 bg-slate-100 p-1"
              >
                {(
                  [
                    {id: 'semua', label: 'Semua'},
                    {id: 'akademik', label: 'Akademik'},
                    {id: 'internasional', label: 'Internasional'},
                  ] as const
                ).map((tab) => {
                  const active = experienceFilter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setExperienceFilter(tab.id)}
                      className={`min-h-[40px] shrink-0 whitespace-nowrap rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600 sm:text-sm ${
                        active
                          ? 'bg-white text-slate-900 shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
              {filteredExperiences.map((exp) => {
                const accentHover =
                  exp.tone === 'sky'
                    ? 'hover:border-sky-300'
                    : 'hover:border-orange-300';

                return (
                  <article
                    key={exp.id}
                    className={`flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-[#FAFBFD] transition-colors duration-150 ${accentHover}`}
                  >
                    <div className="overflow-hidden border-b border-slate-200 bg-slate-100">
                      <ResilientImage
                        src={exp.imageSrc}
                        alt={exp.imageAlt}
                        fallbackTitle={exp.title}
                        fallbackTone={exp.tone}
                        className="aspect-[4/3] w-full object-cover"
                      />
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                      <div>
                        <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
                          <span className="tabular-nums">{exp.year}</span>
                          <span aria-hidden="true">·</span>
                          <span>{exp.location}</span>
                          <span aria-hidden="true">·</span>
                          <span>{exp.categoryLabel}</span>
                        </div>

                        <h3 className="font-display mt-2.5 text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
                          {exp.title}
                        </h3>

                        <p className="mt-1 text-sm font-semibold text-slate-700">
                          {exp.role}
                        </p>

                        <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                          {exp.summary}
                        </p>
                      </div>

                      <div className="mt-6 pt-2">
                        <button
                          type="button"
                          onClick={() => setSelectedExperience(exp)}
                          className="inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-900 transition-colors duration-150 hover:border-orange-300 hover:bg-[#FFF7ED] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600"
                        >
                          <span>Lihat Detail Kegiatan</span>
                          <ArrowUpRight className="h-4 w-4 text-orange-700" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 5. Kontak */}
        <section
          id="kontak"
          className="border-t border-slate-200/80 bg-[#FAFBFD] py-14 sm:py-20"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
              {/* Left: Direct Channels */}
              <div className="lg:col-span-5">
                <p className="text-sm font-semibold text-sky-800">Kontak</p>
                <h2 className="font-display mt-2 text-2xl font-bold tracking-tight text-balance text-slate-900 sm:text-3xl">
                  Mari berdiskusi atau berkolaborasi di acara berikutnya.
                </h2>
                <p className="mt-3 text-base leading-relaxed text-slate-600">
                  Terbuka untuk diskusi seputar kepanitiaan, proyek acara MICE, maupun peluang
                  kolaborasi mahasiswa.
                </p>

                <div className="mt-7 space-y-4">
                  {/* Email Box */}
                  <div className="rounded-2xl border border-sky-200 bg-[#F0F9FF] p-5">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-sky-900">Email</p>
                        <a
                          href={`mailto:${PROFILE.email}`}
                          className="mt-1 block truncate text-sm font-semibold text-slate-900 underline-offset-4 hover:underline sm:text-base"
                        >
                          {PROFILE.email}
                        </a>
                      </div>
                      <Mail className="h-5 w-5 shrink-0 text-sky-700" aria-hidden="true" />
                    </div>

                    <div className="mt-4 flex flex-wrap items-center gap-2.5">
                      <a
                        href={`mailto:${PROFILE.email}`}
                        className="inline-flex min-h-[44px] shrink-0 items-center justify-center whitespace-nowrap rounded-lg bg-[#C2410C] px-4 py-2 text-xs font-semibold text-white transition-colors duration-150 hover:bg-[#9A3412] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600 sm:text-sm"
                      >
                        Kirim Email
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-sky-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 transition-colors duration-150 hover:bg-sky-100/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700 sm:text-sm"
                      >
                        {emailCopied ? (
                          <>
                            <Check className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                            <span>Tersalin</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-4 w-4 text-slate-600" aria-hidden="true" />
                            <span>Salin Alamat</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Instagram Box */}
                  <a
                    href={PROFILE.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-[44px] items-center justify-between gap-4 rounded-2xl border border-amber-200 bg-[#FEFCE8] p-5 transition-colors duration-150 hover:border-orange-300 hover:bg-[#FFF7ED] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600"
                  >
                    <div className="flex items-center gap-3.5">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-orange-900">
                        <Instagram className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-amber-900">Instagram</p>
                        <p className="text-sm font-semibold text-slate-900 sm:text-base">
                          {PROFILE.instagramHandle}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight className="h-5 w-5 shrink-0 text-slate-600" aria-hidden="true" />
                  </a>
                </div>
              </div>

              {/* Right: Neat Mailto Composer */}
              <div className="lg:col-span-7">
                <form
                  onSubmit={handleComposerSubmit}
                  className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8"
                >
                  <h3 className="font-display text-lg font-bold text-slate-900 sm:text-xl">
                    Tulis Pesan Singkat
                  </h3>
                  <p className="mt-1 text-sm text-slate-600">
                    Isi formulir ini untuk menyiapkan draf email langsung ke{' '}
                    <span className="font-medium text-slate-900">{PROFILE.email}</span>.
                  </p>

                  <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-sm font-medium text-slate-800"
                      >
                        Nama Anda
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={senderName}
                        onChange={(e) => setSenderName(e.target.value)}
                        placeholder="Contoh: Raka Pratama"
                        className="mt-1.5 min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-600 focus:outline-2 focus:outline-offset-0 focus:outline-sky-600/30"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-subject"
                        className="block text-sm font-medium text-slate-800"
                      >
                        Topik Pesan
                      </label>
                      <input
                        id="contact-subject"
                        type="text"
                        value={senderSubject}
                        onChange={(e) => setSenderSubject(e.target.value)}
                        placeholder="Contoh: Kolaborasi Acara Kampus"
                        className="mt-1.5 min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-600 focus:outline-2 focus:outline-offset-0 focus:outline-sky-600/30"
                      />
                    </div>
                  </div>

                  <div className="mt-4">
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-medium text-slate-800"
                    >
                      Pesan
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={senderMessage}
                      onChange={(e) => setSenderMessage(e.target.value)}
                      placeholder="Tuliskan pesan atau ajakan kolaborasi Anda di sini..."
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-600 focus:outline-2 focus:outline-offset-0 focus:outline-sky-600/30"
                    />
                  </div>

                  {composerFeedback && (
                    <p
                      role="status"
                      className="mt-3 rounded-lg border border-emerald-200 bg-[#ECFDF5] px-3.5 py-2.5 text-xs font-medium text-emerald-900 sm:text-sm"
                    >
                      {composerFeedback}
                    </p>
                  )}

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                    <p className="text-xs text-slate-500">
                      Tombol kirim akan membuka aplikasi email Anda.
                    </p>
                    <button
                      type="submit"
                      className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#C2410C] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#9A3412] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600"
                    >
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>Siapkan Email</span>
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-slate-200 bg-white py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <p className="text-sm text-slate-600">
            © 2026 {PROFILE.name} <span aria-hidden="true">·</span> {PROFILE.role},{' '}
            {PROFILE.institution}
          </p>
          <a
            href="#pembuka"
            className="inline-flex min-h-[44px] items-center text-sm font-medium text-slate-700 underline-offset-4 transition-colors duration-150 hover:text-slate-900 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-600"
          >
            Kembali ke atas
          </a>
        </div>
      </footer>

      <ExperienceModal
        experience={selectedExperience}
        onClose={() => setSelectedExperience(null)}
      />
    </div>
  );
}
