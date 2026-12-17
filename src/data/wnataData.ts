export type ModuleCategory = 'all' | 'academic' | 'finance' | 'mobile';

export type RoleId = 'kepsek' | 'guru' | 'siswa' | 'walimurid';

export interface CoreSolution {
  id: string;
  number: string;
  title: string;
  description: string;
  featured?: boolean;
  targetModuleId: string;
}

export interface RoleEcosystemItem {
  id: RoleId;
  label: string;
  portalName: string;
  headline: string;
  summary: string;
  highlights: string[];
  mockMetrics: {
    label: string;
    value: string;
    detail: string;
  }[];
  mockFeed: {
    title: string;
    meta: string;
    status: string;
  }[];
}

export interface PlatformModule {
  id: string;
  category: Exclude<ModuleCategory, 'all'>;
  categoryLabel: string;
  title: string;
  subtitle: string;
  description: string;
  image?: string;
  imageAlt?: string;
  metrics: string;
  capabilities: string[];
  previewStats: { label: string; value: string }[];
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface ImpactStat {
  value: string;
  label: string;
  context: string;
}

export interface PricingTier {
  id: 'starter' | 'growth' | 'enterprise';
  name: string;
  tagline: string;
  monthlyPrice: number | null;
  studentLimit: string;
  featured?: boolean;
  ctaLabel: string;
  features: string[];
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  school: string;
  outcome: string;
}

export const HERO_MEDIA = {
  sculpture: '/src/assets/images/wnata_hero_sculpture_1797490310925.jpg',
  educatorsTeam: '/src/assets/images/wnata_educators_team_1797490312742.jpg',
  smartClassroom: '/src/assets/images/wnata_smart_classroom_1797490312435.jpg',
  digitalCampus: '/src/assets/images/wnata_digital_campus_1797490310041.jpg',
};

export const PARTNER_TRUST_NAMES = [
  'SMA Nusantara Jaya',
  'SMK Telkom Digital',
  'Yayasan Al-Falah',
  'SMP Harapan Bangsa',
  'SD Cendekia Mandiri',
  'Madrasah Terpadu',
];

export const CORE_SOLUTIONS: CoreSolution[] = [
  {
    id: 'akademik',
    number: '01',
    title: 'Akademik & E-Rapor',
    description:
      'Kelola jadwal pelajaran, presensi kelas sekali ketuk, input nilai berbasis rubrik, hingga penerbitan rapor digital Kurikulum Merdeka.',
    targetModuleId: 'portal-kepsek',
  },
  {
    id: 'cbt',
    number: '02',
    title: 'Ujian Online (CBT)',
    description:
      'Pelaksanaan ulangan dan ujian sekolah terintegrasi dengan bank soal terstruktur, acak soal otomatis, dan koreksi nilai instan.',
    targetModuleId: 'wnata-cbt',
  },
  {
    id: 'keuangan',
    number: '03',
    title: 'Keuangan & SPP Digital',
    description:
      'Penagihan SPP otomatis, pembayaran Virtual Account dan QRIS, pencatatan uang gedung, hingga dompet cashless di lingkungan sekolah.',
    targetModuleId: 'finance-ppdb',
  },
  {
    id: 'ppdb',
    number: '04',
    title: 'SPMB / PPDB Terpadu',
    description:
      'Penerimaan siswa baru 100% daring mulai dari formulir pendaftaran, verifikasi berkas otomatis, seleksi jalur, hingga daftar ulang.',
    featured: true,
    targetModuleId: 'mobile-suite',
  },
];

export const ROLE_ECOSYSTEM: RoleEcosystemItem[] = [
  {
    id: 'kepsek',
    label: 'Kepala Sekolah',
    portalName: 'Portal Eksekutif Pimpinan',
    headline: 'Kendali Penuh Operasional Sekolah Secara Real-Time',
    summary:
      'Pantau rekapitulasi kehadiran guru dan siswa, serapan keuangan SPP, serta kirim pengumuman kebijakan sekolah dalam satu dasbor terpusat.',
    highlights: [
      'Dasbor eksekutif metrik akademik & keuangan harian',
      'Pemantauan tingkat kehadiran guru & kelas secara langsung',
      'Distribusi pengumuman resmi ke seluruh warga sekolah',
    ],
    mockMetrics: [
      { label: 'Kehadiran Siswa', value: '97.4%', detail: '1.142 dari 1.172 hadir' },
      { label: 'Kehadiran Guru', value: '98.6%', detail: '71 dari 72 mengajar' },
      { label: 'SPP Terbayar', value: '92.8%', detail: 'Periode Desember 2026' },
    ],
    mockFeed: [
      { title: 'Rekap Ujian Akhir Semester XI IPA', meta: 'Akademik · 14 menit lalu', status: 'Selesai 98%' },
      { title: 'Laporan Mutasi Kas & QRIS Kantin', meta: 'Keuangan · Hari ini', status: 'Terverifikasi' },
      { title: 'Pengumuman Libur Akhir Semester', meta: 'Siaran Sekolah · Terjadwal', status: 'Terkirim' },
    ],
  },
  {
    id: 'guru',
    label: 'Guru',
    portalName: 'Aplikasi WNATA Guru',
    headline: 'Pangkas Administrasi Manual, Fokus Pada Kualitas Mengajar',
    summary:
      'Catat presensi kelas dengan sekali ketuk, distribusikan tugas dengan tenggat waktu, dan sinkronkan nilai meski sempat berada di area tanpa internet.',
    highlights: [
      'Presensi sekali ketuk per jam pelajaran dengan sinkronisasi otomatis',
      'Manajemen tugas daring, rubrik penilaian, dan bank soal',
      'Mode offline yang menyelaraskan data saat koneksi kembali aktif',
    ],
    mockMetrics: [
      { label: 'Kelas Hari Ini', value: '4 Kelas', detail: 'XII RPL 1 – XII TKJ 2' },
      { label: 'Tugas Dinilai', value: '128 / 135', detail: 'Matematika Terapan' },
      { label: 'Sinkronisasi', value: 'Aktif', detail: 'Cloud & Mode Offline' },
    ],
    mockFeed: [
      { title: 'Presensi XII RPL 1 — Jam ke-3', meta: '35 Hadir · 1 Izin', status: 'Tersimpan' },
      { title: 'Kuis Aljabar Linear Bab 4', meta: 'Bank Soal · Otomatis', status: 'Terjadwal' },
      { title: 'Input Nilai Praktik Semester Ganjil', meta: 'E-Rapor · Rubrik K-Merdeka', status: 'Lengkap' },
    ],
  },
  {
    id: 'siswa',
    label: 'Siswa',
    portalName: 'Aplikasi WNATA Murid',
    headline: 'Jadwal, Materi Ajar, Kuis, Hingga Jurnal E-PKL Dalam Satu Genggaman',
    summary:
      'Memudahkan siswa mengakses materi pembelajaran mandiri, mengerjakan ujian CBT, memantau absensi, serta mengisi jurnal PKL harian bagi sekolah vokasi.',
    highlights: [
      'Jadwal pelajaran harian, modul materi, dan forum diskusi kelas',
      'Latihan soal, kuis interaktif, dan kisi-kisi ujian resmi',
      'Modul E-PKL (absensi lokasi & jurnal kegiatan) serta Tahfidz/Tahsin',
    ],
    mockMetrics: [
      { label: 'Kehadiran Semester', value: '99.0%', detail: '0 Alpa · 1 Izin' },
      { label: 'Tugas Aktif', value: '2 Tugas', detail: 'Tenggat Jumat, 17:00' },
      { label: 'Jurnal E-PKL', value: '42 Hari', detail: 'Tervalidasi Pembimbing' },
    ],
    mockFeed: [
      { title: 'Modul Pemrograman Web Lanjut', meta: 'Materi Baru · Pak Hendra', status: 'Belum Dibaca' },
      { title: 'Latihan Ujian Sekolah Fisika', meta: '40 Soal · 90 Menit', status: 'Siap Dikerjakan' },
      { title: 'Jurnal Harian PKL — PT Teknologi Nusantara', meta: 'Logbook Vokasi · 08:00 WIB', status: 'Disetujui' },
    ],
  },
  {
    id: 'walimurid',
    label: 'Wali Murid',
    portalName: 'Aplikasi WNATA Wali Murid',
    headline: 'Transparansi Kehadiran, Akademik, Tagihan & Penjemputan Anak',
    summary:
      'Orang tua menerima notifikasi kedatangan anak secara langsung, memantau kartu karakter, melunasi SPP tanpa antre, hingga fitur Digital Pick-Up.',
    highlights: [
      'Notifikasi kehadiran harian & kartu karakter kedisiplinan siswa',
      'Pembayaran tagihan SPP, uang gedung, dan top-up uang saku cashless',
      'Pengajuan izin daring, konsultasi BK, dan layanan Digital Pick-Up',
    ],
    mockMetrics: [
      { label: 'Status Masuk', value: '06:54 WIB', detail: 'Tercatat di Gerbang Utama' },
      { label: 'Poin Prestasi', value: '+85 Poin', detail: 'Kartu Karakter Positif' },
      { label: 'Tagihan SPP', value: 'Lunas', detail: 'Pembayaran via QRIS' },
    ],
    mockFeed: [
      { title: 'Ananda tiba di sekolah tepat waktu', meta: 'Presensi Gerbang · 06:54 WIB', status: 'Hadir' },
      { title: 'Rapor Tengah Semester Ganjil Terbit', meta: 'Akademik · PDF Digital', status: 'Tersedia' },
      { title: 'Konfirmasi Penjemputan Digital Pick-Up', meta: 'Gerbang Selatan · 15:30 WIB', status: 'Siap' },
    ],
  },
];

export const PLATFORM_MODULES: PlatformModule[] = [
  {
    id: 'portal-kepsek',
    category: 'academic',
    categoryLabel: 'Akademik & CBT',
    title: 'Dasbor Eksekutif & E-Rapor Terpadu',
    subtitle: 'Kendali Penuh Manajemen Sekolah',
    description:
      'Pusat pemantauan akademik real-time untuk kepala sekolah dan wakil kurikulum. Mengintegrasikan presensi kelas, rekap nilai rubrik Kurikulum Merdeka, hingga pencetakan rapor digital.',
    image: HERO_MEDIA.educatorsTeam,
    imageAlt: 'Tim pimpinan sekolah meninjau dasbor akademik WNATA',
    metrics: 'Rekap nilai & rapor 4x lebih cepat',
    capabilities: [
      'Dasbor statistik kehadiran guru & siswa harian',
      'Pengolahan nilai sumatif, formatif, dan P5 otomatis',
      'Pengumuman sekolah terpusat ke aplikasi wali murid',
    ],
    previewStats: [
      { label: 'Tingkat Kehadiran', value: '97.4%' },
      { label: 'Rapor Terverifikasi', value: '1.140' },
      { label: 'Waktu Proses', value: '< 5 Menit' },
    ],
  },
  {
    id: 'wnata-cbt',
    category: 'academic',
    categoryLabel: 'Akademik & CBT',
    title: 'WNATA Exam (CBT) Anti-Curang',
    subtitle: 'Asesmen Daring & Luring Sekolah',
    description:
      'Platform ujian berbasis komputer dan smartphone yang responsif untuk ulangan harian, PTS, hingga ujian akhir sekolah dengan sistem token ujian dan pengacakan soal otomatis.',
    image: HERO_MEDIA.smartClassroom,
    imageAlt: 'Siswa mengikuti ujian digital di ruang kelas modern',
    metrics: 'Mendukung 5.000+ peserta ujian serentak',
    capabilities: [
      'Bank soal multi-format (Pilihan Ganda, Esai, Audio/Gambar)',
      'Deteksi perpindahan tab & pengacakan urutan soal per siswa',
      'Analisis butir soal & rekap skor langsung masuk ke daftar nilai',
    ],
    previewStats: [
      { label: 'Kapasitas Serentak', value: '5.000+' },
      { label: 'Koreksi Otomatis', value: '100%' },
      { label: 'Stabilitas Server', value: '99.9%' },
    ],
  },
  {
    id: 'finance-ppdb',
    category: 'finance',
    categoryLabel: 'Keuangan & PPDB',
    title: 'Smart Finance, SPP & SPMB Online',
    subtitle: 'Administrasi Keuangan & Penerimaan Siswa',
    description:
      'Otomatisasi penerimaan peserta didik baru (SPMB/PPDB) hingga pengelolaan tagihan SPP, uang gedung, dan transaksi kantin cashless dengan rekonsiliasi bank instan.',
    image: HERO_MEDIA.digitalCampus,
    imageAlt: 'Area layanan administrasi dan perpustakaan digital sekolah modern',
    metrics: 'Rekonsiliasi pembayaran SPP otomatis 24/7',
    capabilities: [
      'Formulir PPDB online, seleksi jalur zonasi/prestasi & daftar ulang',
      'Tagihan SPP otomatis via WhatsApp dengan Virtual Account & QRIS',
      'Laporan arus kas yayasan & tunggakan per kelas secara real-time',
    ],
    previewStats: [
      { label: 'Pendaftar PPDB', value: '2.450' },
      { label: 'Pembayaran Otomatis', value: 'VA & QRIS' },
      { label: 'Akurasi Pembukuan', value: '100%' },
    ],
  },
  {
    id: 'mobile-suite',
    category: 'mobile',
    categoryLabel: 'Aplikasi Mobile',
    title: 'WNATA Mobile Suite, E-PKL & Digital Pick-Up',
    subtitle: 'Ekosistem Mobile Guru, Siswa & Orang Tua',
    description:
      'Aplikasi mobile terpisah sesuai peran pengguna untuk presensi sekali ketuk, jurnal praktik kerja lapangan (E-PKL) siswa SMK, kartu karakter, hingga sistem jemput anak digital.',
    image: HERO_MEDIA.sculpture,
    imageAlt: 'Visualisasi sistem terpadu aplikasi mobile WNATA',
    metrics: 'Tersedia di Web & Android dengan Sinkronisasi Cloud',
    capabilities: [
      'Presensi guru dengan mode offline auto-sync',
      'Jurnal harian E-PKL & validasi pembimbing industri untuk SMK',
      'Kartu karakter kedisiplinan, layanan BK, & Digital Pick-Up',
    ],
    previewStats: [
      { label: 'Aplikasi Terhubung', value: '4 Peran' },
      { label: 'Notifikasi Orang Tua', value: 'Real-Time' },
      { label: 'Dukungan Offline', value: 'Tersedia' },
    ],
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Konsultasi Kebutuhan',
    description: 'Pemetaan alur akademik, keuangan, dan peran pengguna sesuai jenjang sekolah atau yayasan Anda.',
  },
  {
    number: '02',
    title: 'Migrasi Data Terpadu',
    description: 'Impor data siswa, guru, rombel, dan riwayat tagihan SPP secara aman dan terstruktur.',
  },
  {
    number: '03',
    title: 'Aktivasi Modul & Branding',
    description: 'Penyesuaian domain sekolah, logo identitas lembaga, serta aktivasi pembayaran Virtual Account.',
  },
  {
    number: '04',
    title: 'Pelatihan Tim Sekolah',
    description: 'Pendampingan langsung bagi operator, guru, wali kelas, dan pimpinan sekolah hingga mahir.',
  },
  {
    number: '05',
    title: 'Dukungan Berkelanjutan',
    description: 'Tim teknis siap membantu pemeliharaan sistem, pembaruan kurikulum, dan operasional harian.',
  },
];

export const IMPACT_STATS: ImpactStat[] = [
  {
    value: '500+',
    label: 'Sekolah & Yayasan',
    context: 'SD, SMP, SMA, SMK hingga Madrasah di Indonesia',
  },
  {
    value: '250.000+',
    label: 'Pengguna Aktif',
    context: 'Kepala sekolah, guru, siswa, dan wali murid terhubung',
  },
  {
    value: '14+',
    label: 'Modul Terintegrasi',
    context: 'Akademik, CBT, PPDB, Keuangan SPP, E-Rapor, & E-PKL',
  },
  {
    value: '99.9%',
    label: 'Reliabilitas Cloud',
    context: 'Akses cepat 24 jam dengan pencadangan data harian',
  },
];

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'starter',
    name: 'Starter Sekolah',
    tagline: 'Cocok untuk sekolah rintisan digital hingga 300 siswa aktif.',
    monthlyPrice: 1250000,
    studentLimit: 'Maks. 300 Siswa Aktif',
    ctaLabel: 'Pilih Starter',
    features: [
      'Manajemen Akademik, Jadwal & Presensi Digital',
      'Portal Kepala Sekolah, Guru, Siswa & Wali Murid',
      'Modul E-Rapor & Pengolahan Nilai Otomatis',
      'Notifikasi Kehadiran & Pengumuman Sekolah',
      'Pelatihan Online & Dukungan Jam Kerja',
    ],
  },
  {
    id: 'growth',
    name: 'Growth Terpadu',
    tagline: 'Paket terpopuler untuk digitalisasi menyeluruh hingga 1.000 siswa.',
    monthlyPrice: 2450000,
    studentLimit: 'Maks. 1.000 Siswa Aktif',
    featured: true,
    ctaLabel: 'Pilih Growth',
    features: [
      'Semua Fitur Starter + Modul Ujian Online (CBT)',
      'Keuangan SPP Otomatis via Virtual Account & QRIS',
      'Modul SPMB / PPDB Online & Verifikasi Berkas',
      'Aplikasi Mobile Android + Fitur E-PKL & Digital Pick-Up',
      'Pelatihan Tatap Muka / Hybrid & Dukungan Prioritas',
    ],
  },
  {
    id: 'enterprise',
    name: 'Enterprise Yayasan',
    tagline: 'Solusi khusus multi-unit sekolah, pesantren, dan skala besar.',
    monthlyPrice: null,
    studentLimit: 'Siswa & Unit Sekolah Tak Terbatas',
    ctaLabel: 'Konsultasi Khusus',
    features: [
      'Dasbor Konsolidasi Lintas Sekolah untuk Pengurus Yayasan',
      'White-Label Nama & Logo Sekolah di Aplikasi',
      'Integrasi Kantin Cashless, Kartu Pelajar & Perpustakaan',
      'Infrastruktur Server Dedikasi & Keamanan Berlapis',
      'Account Manager & Tim Teknis Siaga 24/7',
    ],
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    quote:
      'Sejak menggunakan WNATA, rekap presensi harian dan penagihan SPP di sekolah kami berjalan otomatis. Orang tua langsung menerima notifikasi saat anak tiba di gerbang, dan waktu pengerjaan rapor berkurang hingga 70%.',
    author: 'Drs. H. Ahmad Fauzi, M.Pd.',
    role: 'Kepala Sekolah',
    school: 'SMA Negeri Harapan Nusantara, Malang',
    outcome: '70% lebih cepat dalam proses administrasi rapor & SPP',
  },
  {
    id: 't2',
    quote:
      'Modul E-PKL dan ujian CBT di WNATA sangat membantu SMK kami. Pembimbing bisa memantau jurnal PKL siswa di industri secara real-time, sementara ujian akhir berjalan lancar untuk 1.200 siswa bersamaan.',
    author: 'Siti Rahmawati, S.Kom., M.T.',
    role: 'Wakil Kepala Kurikulum',
    school: 'SMK Teknologi Mandiri, Surabaya',
    outcome: '1.200+ siswa mengikuti CBT serentak tanpa kendala',
  },
  {
    id: 't3',
    quote:
      'Pengurus yayasan kini dapat melihat laporan keuangan empat unit sekolah dalam satu layar tanpa menunggu rekap manual akhir bulan. Transparansi kepada wali murid juga meningkat drastis.',
    author: 'Ir. Hendrawan Kusuma',
    role: 'Ketua Yayasan Pendidikan',
    school: 'Yayasan Cendekia Utama, Yogyakarta',
    outcome: '4 unit sekolah terkonsolidasi dalam satu dasbor yayasan',
  },
];
