import React, { useCallback, useEffect, useState } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut, User } from 'firebase/auth';
import {
  ArrowLeft,
  Building2,
  CalendarCheck,
  Database,
  GraduationCap,
  LogIn,
  LogOut,
  Moon,
  Pencil,
  Plus,
  Search,
  Sun,
  Trash2,
} from 'lucide-react';
import { auth, googleProvider } from '../../firebase';
import {
  createDemoRequest,
  createSchool,
  createStudent,
  listDemoRequests,
  listSchools,
  listStudents,
  removeDemoRequest,
  removeSchool,
  removeStudent,
  seedSampleFirestoreData,
  StorageBackendMode,
  updateDemoRequest,
  updateSchool,
  updateStudent,
} from '../../services/adminStorage';
import {
  computeAdminSummary,
  DemoAdminInput,
  DemoRequestRecord,
  DemoRequestStatus,
  filterDemoRequests,
  filterSchools,
  filterStudents,
  SchoolInput,
  SchoolRecord,
  SchoolStatus,
  SppStatus,
  StudentInput,
  StudentRecord,
} from '../../utils/adminLogic';
import { formatRupiah, generateDemoReference } from '../../utils/wnataLogic';
import { WnataLogo } from '../WnataLogo';
import { AdminCrudModal, AdminEntityTab } from './AdminCrudModal';

interface AdminDashboardProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onExitAdmin: () => void;
}

const TAB_LABELS: Record<AdminEntityTab, { label: string; cta: string }> = {
  schools: { label: 'Sekolah Mitra', cta: 'Tambah Sekolah' },
  students: { label: 'Siswa & SPP', cta: 'Tambah Siswa' },
  demos: { label: 'Permintaan Demo', cta: 'Tambah Permintaan' },
};

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  theme,
  onToggleTheme,
  onExitAdmin,
}) => {
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [storageMode, setStorageMode] = useState<StorageBackendMode | null>(null);
  const [activeTab, setActiveTab] = useState<AdminEntityTab>('schools');

  const [schools, setSchools] = useState<SchoolRecord[]>([]);
  const [students, setStudents] = useState<StudentRecord[]>([]);
  const [demos, setDemos] = useState<DemoRequestRecord[]>([]);

  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Filter & Search
  const [searchQuery, setSearchQuery] = useState('');
  const [schoolStatusFilter, setSchoolStatusFilter] = useState<SchoolStatus | 'Semua'>('Semua');
  const [sppFilter, setSppFilter] = useState<SppStatus | 'Semua'>('Semua');
  const [demoStatusFilter, setDemoStatusFilter] = useState<DemoRequestStatus | 'Semua'>('Semua');

  // Create / Edit Modal
  const [modalOpen, setModalOpen] = useState(false);
  const [editingSchool, setEditingSchool] = useState<SchoolRecord | null>(null);
  const [editingStudent, setEditingStudent] = useState<StudentRecord | null>(null);
  const [editingDemo, setEditingDemo] = useState<DemoRequestRecord | null>(null);

  // Delete Confirmation Modal
  const [deleteTarget, setDeleteTarget] = useState<{
    entity: AdminEntityTab;
    id: string;
    label: string;
  } | null>(null);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthReady(true);
      if (currentUser && currentUser.emailVerified) {
        setStorageMode('firestore');
      }
    });
    return unsub;
  }, []);

  const loadAllData = useCallback(async (mode: StorageBackendMode) => {
    setLoading(true);
    setErrorMsg(null);
    try {
      const [sch, stu, dem] = await Promise.all([
        listSchools(mode),
        listStudents(mode),
        listDemoRequests(mode),
      ]);
      setSchools(sch);
      setStudents(stu);
      setDemos(dem);
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? 'Gagal memuat data dari Firestore. Pastikan akun Anda memiliki akses Admin terverifikasi atau gunakan Mode Lokal.'
          : 'Terjadi kesalahan saat memuat data.'
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (storageMode) {
      void loadAllData(storageMode);
    }
  }, [storageMode, loadAllData]);

  const handleGoogleSignIn = async () => {
    setErrorMsg(null);
    try {
      const res = await signInWithPopup(auth, googleProvider);
      if (res.user) {
        setStorageMode('firestore');
      }
    } catch {
      setErrorMsg(
        'Login Google dibatalkan atau diblokir oleh browser. Anda tetap dapat menggunakan Mode Pratinjau Lokal.'
      );
    }
  };

  const handleSignOut = async () => {
    await signOut(auth);
    setStorageMode(null);
    setSchools([]);
    setStudents([]);
    setDemos([]);
  };

  const handleSeedFirestore = async () => {
    setSaving(true);
    setErrorMsg(null);
    try {
      await seedSampleFirestoreData();
      await loadAllData('firestore');
    } catch {
      setErrorMsg('Gagal mengisi data contoh ke Firestore.');
    } finally {
      setSaving(false);
    }
  };

  const openCreateModal = () => {
    setEditingSchool(null);
    setEditingStudent(null);
    setEditingDemo(null);
    setModalOpen(true);
  };

  const handleSaveSchool = async (input: SchoolInput, editingId?: string) => {
    if (!storageMode) return;
    setSaving(true);
    setErrorMsg(null);
    try {
      if (editingId) {
        await updateSchool(storageMode, editingId, input);
      } else {
        await createSchool(storageMode, input);
      }
      setModalOpen(false);
      await loadAllData(storageMode);
    } catch {
      setErrorMsg('Gagal menyimpan data sekolah.');
    } finally {
      setSaving(false);
    }
  };

  const handleSaveStudent = async (input: StudentInput, editingId?: string) => {
    if (!storageMode) return;
    setSaving(true);
    setErrorMsg(null);
    try {
      if (editingId) {
        await updateStudent(storageMode, editingId, input);
      } else {
        await createStudent(storageMode, input);
      }
      setModalOpen(false);
      await loadAllData(storageMode);
    } catch {
      setErrorMsg('Gagal menyimpan data siswa.');
    } finally {
      setSaving(false);
    }
  };

  const handleSaveDemo = async (input: DemoAdminInput, editingId?: string) => {
    if (!storageMode) return;
    setSaving(true);
    setErrorMsg(null);
    try {
      if (editingId) {
        await updateDemoRequest(storageMode, editingId, input);
      } else {
        await createDemoRequest(storageMode, {
          ...input,
          referenceCode: generateDemoReference(input.schoolName),
        });
      }
      setModalOpen(false);
      await loadAllData(storageMode);
    } catch {
      setErrorMsg('Gagal menyimpan permintaan demo.');
    } finally {
      setSaving(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget || !storageMode) return;
    setSaving(true);
    setErrorMsg(null);
    try {
      if (deleteTarget.entity === 'schools') {
        await removeSchool(storageMode, deleteTarget.id);
      } else if (deleteTarget.entity === 'students') {
        await removeStudent(storageMode, deleteTarget.id);
      } else {
        await removeDemoRequest(storageMode, deleteTarget.id);
      }
      setDeleteTarget(null);
      await loadAllData(storageMode);
    } catch {
      setErrorMsg('Gagal menghapus catatan.');
    } finally {
      setSaving(false);
    }
  };

  const summary = computeAdminSummary(schools, students, demos);
  const visibleSchools = filterSchools(schools, searchQuery, schoolStatusFilter);
  const visibleStudents = filterStudents(students, searchQuery, sppFilter);
  const visibleDemos = filterDemoRequests(demos, searchQuery, demoStatusFilter);

  const renderStatusIndicator = (
    status: string,
    tone: 'green' | 'amber' | 'crimson' | 'orange'
  ) => {
    const colorMap = {
      green: 'text-emerald-700 dark:text-emerald-400',
      amber: 'text-amber-700 dark:text-amber-400',
      crimson: 'text-red-700 dark:text-red-400',
      orange: 'text-orange-700 dark:text-orange-400',
    };
    return <span className={`text-xs font-semibold ${colorMap[tone]}`}>{status}</span>;
  };

  // Authentication / Mode Gate if neither signed in nor Local Mode selected
  if (!storageMode) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-[#070709] text-slate-900 dark:text-zinc-100 flex flex-col justify-between p-4 sm:p-6">
        <div className="max-w-7xl w-full mx-auto flex items-center justify-between">
          <button
            type="button"
            onClick={onExitAdmin}
            className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-slate-950 dark:text-zinc-300 dark:hover:text-white cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Kembali ke Beranda</span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Aktifkan mode cerah' : 'Aktifkan mode gelap'}
            className="inline-flex items-center justify-center w-10 h-10 rounded-xl border border-slate-200 bg-white text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-zinc-200 cursor-pointer"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4 text-orange-400" /> : <Moon className="w-4 h-4" />}
          </button>
        </div>

        <div className="max-w-md w-full mx-auto my-auto liquid-glass rounded-3xl p-7 sm:p-9 space-y-6">
          <WnataLogo size="md" showTagline={true} />
          <div className="space-y-2">
            <h1 className="font-display font-bold text-2xl text-slate-900 dark:text-white">
              Konsol Admin WNATA
            </h1>
            <p className="text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">
              Kelola data sekolah mitra, siswa &amp; status SPP, serta permintaan demo sekolah dengan
              operasi CRUD terpadu.
            </p>
          </div>

          {errorMsg && (
            <div
              role="alert"
              className="rounded-xl border border-red-300 bg-red-50 dark:border-red-500/30 dark:bg-red-950/30 p-3 text-xs text-red-700 dark:text-red-300"
            >
              {errorMsg}
            </div>
          )}

          <div className="space-y-3">
            <button
              type="button"
              disabled={!authReady}
              onClick={handleGoogleSignIn}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-wnata-gradient text-white text-sm font-semibold shadow-lg shadow-orange-600/20 hover:brightness-110 cursor-pointer liquid-pill-btn disabled:opacity-60"
            >
              <LogIn className="w-4 h-4" aria-hidden="true" />
              <span>Masuk dengan Google (Firestore Cloud)</span>
            </button>

            <button
              type="button"
              onClick={() => setStorageMode('local')}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-slate-300 bg-white hover:bg-slate-100 text-slate-800 dark:border-white/15 dark:bg-white/5 dark:hover:bg-white/10 dark:text-zinc-100 text-sm font-semibold cursor-pointer"
            >
              <Database className="w-4 h-4 text-orange-500" aria-hidden="true" />
              <span>Masuk Mode Pratinjau Lokal</span>
            </button>
          </div>

          <p className="text-xs text-slate-500 dark:text-zinc-500 leading-relaxed">
            Mode Cloud menyimpan data langsung ke Firebase Firestore sesuai aturan keamanan admin
            terverifikasi. Mode Pratinjau Lokal menyimpan data di browser untuk uji coba instan.
          </p>
        </div>

        <div className="text-center text-xs text-slate-500 dark:text-zinc-500">
          WNATA Education Platform · Konsol Manajemen Terpadu
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-slate-50 dark:bg-[#070709] text-slate-900 dark:text-zinc-100 flex flex-col lg:flex-row">
      {/* Sidebar (256px desktop) */}
      <aside className="w-full lg:w-64 shrink-0 border-b lg:border-b-0 lg:border-r border-slate-200 dark:border-white/10 bg-white/80 dark:bg-[#0A0A0D] backdrop-blur-xl p-4 lg:p-5 flex flex-col justify-between gap-3.5 lg:gap-6">
        <div className="space-y-3.5 lg:space-y-6">
          <div className="flex items-center justify-between gap-3">
            <WnataLogo size="sm" showTagline={false} />
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Aktifkan mode cerah' : 'Aktifkan mode gelap'}
              className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-xl border border-slate-200 bg-slate-50 text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-zinc-200 cursor-pointer"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4 text-orange-400" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>

          <nav aria-label="Menu Konsol Admin" className="flex flex-wrap lg:flex-col gap-1.5">
            <button
              type="button"
              onClick={() => {
                setActiveTab('schools');
                setSearchQuery('');
              }}
              className={`flex items-center gap-2 px-3 py-2 lg:px-3.5 lg:py-2.5 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap cursor-pointer ${
                activeTab === 'schools'
                  ? 'bg-wnata-gradient text-white shadow-md shadow-orange-600/20'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-950 dark:text-zinc-400 dark:hover:bg-white/5 dark:hover:text-white'
              }`}
            >
              <Building2 className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Sekolah Mitra</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setActiveTab('students');
                setSearchQuery('');
              }}
              className={`flex items-center gap-2 px-3 py-2 lg:px-3.5 lg:py-2.5 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap cursor-pointer ${
                activeTab === 'students'
                  ? 'bg-wnata-gradient text-white shadow-md shadow-orange-600/20'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-950 dark:text-zinc-400 dark:hover:bg-white/5 dark:hover:text-white'
              }`}
            >
              <GraduationCap className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Siswa &amp; SPP</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setActiveTab('demos');
                setSearchQuery('');
              }}
              className={`flex items-center gap-2 px-3 py-2 lg:px-3.5 lg:py-2.5 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap cursor-pointer ${
                activeTab === 'demos'
                  ? 'bg-wnata-gradient text-white shadow-md shadow-orange-600/20'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-950 dark:text-zinc-400 dark:hover:bg-white/5 dark:hover:text-white'
              }`}
            >
              <CalendarCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Permintaan Demo</span>
            </button>
          </nav>
        </div>

        <div className="space-y-2.5 pt-3 lg:pt-4 border-t border-slate-200 dark:border-white/10">
          <div className="flex items-center justify-between lg:block text-xs text-slate-600 dark:text-zinc-400 lg:space-y-1 gap-2">
            <div className="font-semibold text-slate-900 dark:text-white">
              {storageMode === 'firestore' ? 'Firebase Firestore' : 'Penyimpanan Lokal'}
            </div>
            <div className="truncate">
              {user?.email ?? 'Sesi Pratinjau Admin'}
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-1 gap-2">
            {storageMode === 'local' ? (
              <button
                type="button"
                onClick={handleGoogleSignIn}
                className="w-full inline-flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10 dark:text-zinc-200 text-xs font-semibold cursor-pointer"
              >
                <LogIn className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span className="truncate">Google Cloud</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={handleSignOut}
                className="w-full inline-flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10 dark:text-zinc-200 text-xs font-semibold cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span className="truncate">Keluar Google</span>
              </button>
            )}

            <button
              type="button"
              onClick={onExitAdmin}
              className="w-full inline-flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-100 text-slate-700 dark:border-white/10 dark:bg-transparent dark:hover:bg-white/5 dark:text-zinc-300 text-xs font-semibold cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span className="truncate">Kembali ke Website</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Bar Contract: Breadcrumb on Left, Theme + Primary CTA on Right */}
        <header className="h-16 px-4 sm:px-8 border-b border-slate-200 dark:border-white/10 bg-white/70 dark:bg-[#0A0A0D]/80 backdrop-blur-xl flex items-center justify-between gap-3 sm:gap-6">
          <div className="flex items-center gap-2 text-sm min-w-0">
            <span className="hidden sm:inline text-slate-500 dark:text-zinc-400 whitespace-nowrap">Admin WNATA</span>
            <span className="hidden sm:inline text-slate-400 dark:text-zinc-600" aria-hidden="true">/</span>
            <h1 className="font-display font-bold text-slate-900 dark:text-white truncate">
              {TAB_LABELS[activeTab].label}
            </h1>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Aktifkan mode cerah' : 'Aktifkan mode gelap'}
              className="hidden lg:inline-flex items-center justify-center w-9 h-9 rounded-xl border border-slate-200 bg-white hover:bg-slate-100 text-slate-700 dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10 dark:text-zinc-200 cursor-pointer"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4 text-orange-400" /> : <Moon className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={openCreateModal}
              className="inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-2 rounded-xl bg-wnata-gradient text-white text-xs sm:text-sm font-semibold shadow-md shadow-orange-600/20 hover:brightness-110 whitespace-nowrap shrink-0 cursor-pointer liquid-pill-btn"
            >
              <Plus className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{TAB_LABELS[activeTab].cta}</span>
            </button>
          </div>
        </header>

        <main className="p-4 sm:p-8 space-y-6 max-w-7xl w-full mx-auto">
          {errorMsg && (
            <div
              role="alert"
              className="rounded-2xl border border-red-300 bg-red-50 dark:border-red-500/30 dark:bg-red-950/30 p-4 flex flex-wrap items-center justify-between gap-3 text-sm text-red-700 dark:text-red-300"
            >
              <span>{errorMsg}</span>
              {storageMode === 'firestore' && (
                <button
                  type="button"
                  onClick={() => setStorageMode('local')}
                  className="px-3 py-1.5 rounded-lg bg-red-600 text-white text-xs font-semibold cursor-pointer"
                >
                  Beralih ke Mode Lokal
                </button>
              )}
            </div>
          )}

          {/* KPI Summary Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="liquid-glass rounded-2xl p-4 sm:p-5">
              <div className="text-xs text-slate-500 dark:text-zinc-400">Sekolah Mitra</div>
              <div className="font-mono-num text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mt-1">
                {summary.totalSchools}
              </div>
              <div className="text-xs text-emerald-700 dark:text-emerald-400 mt-1">
                {summary.activeSchools} berstatus Aktif
              </div>
            </div>

            <div className="liquid-glass rounded-2xl p-4 sm:p-5">
              <div className="text-xs text-slate-500 dark:text-zinc-400">Kapasitas Siswa</div>
              <div className="font-mono-num text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mt-1">
                {summary.totalStudentsCount.toLocaleString('id-ID')}
              </div>
              <div className="text-xs text-slate-500 dark:text-zinc-400 mt-1">
                {summary.totalTrackedStudents} siswa terdata di tabel
              </div>
            </div>

            <div className="liquid-glass rounded-2xl p-4 sm:p-5">
              <div className="text-xs text-slate-500 dark:text-zinc-400">Tagihan SPP Lunas</div>
              <div className="font-mono-num text-2xl sm:text-3xl font-bold text-emerald-700 dark:text-emerald-400 mt-1">
                {summary.paidSppCount}
              </div>
              <div className="text-xs text-amber-700 dark:text-amber-400 mt-1">
                {summary.pendingSppCount} menunggu · {summary.overdueSppCount} menunggak
              </div>
            </div>

            <div className="liquid-glass rounded-2xl p-4 sm:p-5">
              <div className="text-xs text-slate-500 dark:text-zinc-400">Permintaan Demo Baru</div>
              <div className="font-mono-num text-2xl sm:text-3xl font-bold text-wnata-gradient mt-1">
                {summary.newDemoCount}
              </div>
              <div className="text-xs text-slate-500 dark:text-zinc-400 mt-1">
                Total {demos.length} pengajuan masuk
              </div>
            </div>
          </div>

          {/* Search & Segmented Filters */}
          <div className="liquid-glass rounded-2xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="relative flex-1 max-w-md">
              <Search
                className="w-4 h-4 text-slate-400 dark:text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
              <input
                type="search"
                aria-label="Cari data di tabel"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={
                  activeTab === 'schools'
                    ? 'Cari nama sekolah, NPSN, atau kota...'
                    : activeTab === 'students'
                      ? 'Cari nama siswa, NISN, atau kelas...'
                      : 'Cari sekolah, PIC, atau kode referensi...'
                }
                className="w-full pl-10 pr-4 py-2 rounded-xl bg-white border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-orange-500 dark:bg-zinc-950 dark:border-white/10 dark:text-white dark:placeholder:text-zinc-500"
              />
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {activeTab === 'schools' &&
                (['Semua', 'Aktif', 'Uji Coba', 'Nonaktif'] as const).map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setSchoolStatusFilter(st)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                      schoolStatusFilter === st
                        ? 'bg-wnata-gradient text-white'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-white/5 dark:text-zinc-300 dark:hover:bg-white/10'
                    }`}
                  >
                    {st}
                  </button>
                ))}

              {activeTab === 'students' &&
                (['Semua', 'Lunas', 'Menunggu', 'Menunggak'] as const).map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setSppFilter(st)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                      sppFilter === st
                        ? 'bg-wnata-gradient text-white'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-white/5 dark:text-zinc-300 dark:hover:bg-white/10'
                    }`}
                  >
                    {st}
                  </button>
                ))}

              {activeTab === 'demos' &&
                (['Semua', 'Baru', 'Dijadwalkan', 'Selesai'] as const).map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setDemoStatusFilter(st)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                      demoStatusFilter === st
                        ? 'bg-wnata-gradient text-white'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-white/5 dark:text-zinc-300 dark:hover:bg-white/10'
                    }`}
                  >
                    {st}
                  </button>
                ))}
            </div>
          </div>

          {/* Data Table Surface */}
          <div className="liquid-glass rounded-2xl overflow-hidden">
            {loading ? (
              <div className="p-6 space-y-3" aria-busy="true">
                {[1, 2, 3, 4].map((row) => (
                  <div
                    key={row}
                    className="h-11 rounded-xl bg-slate-200/70 dark:bg-white/5 animate-pulse"
                  />
                ))}
              </div>
            ) : (
              <>
                {/* SCHOOLS TABLE */}
                {activeTab === 'schools' && (
                  visibleSchools.length === 0 ? (
                    <div className="p-10 text-center space-y-3">
                      <p className="text-sm text-slate-600 dark:text-zinc-400">
                        Belum ada data sekolah yang sesuai filter.
                      </p>
                      <div className="flex flex-wrap justify-center gap-2">
                        <button
                          type="button"
                          onClick={openCreateModal}
                          className="px-4 py-2 rounded-xl bg-wnata-gradient text-white text-xs font-semibold cursor-pointer"
                        >
                          Tambah Sekolah Pertama
                        </button>
                        {storageMode === 'firestore' && schools.length === 0 && (
                          <button
                            type="button"
                            disabled={saving}
                            onClick={handleSeedFirestore}
                            className="px-4 py-2 rounded-xl border border-slate-300 bg-white text-slate-800 dark:border-white/15 dark:bg-white/5 dark:text-zinc-200 text-xs font-semibold cursor-pointer"
                          >
                            Muat Data Contoh Firestore
                          </button>
                        )}
                      </div>
                    </div>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="border-b border-slate-200 dark:border-white/10 text-xs font-semibold text-slate-500 dark:text-zinc-400">
                            <th className="py-3 px-4">Sekolah / Yayasan</th>
                            <th className="py-3 px-4">NPSN</th>
                            <th className="py-3 px-4">Jenjang</th>
                            <th className="py-3 px-4">Kota</th>
                            <th className="py-3 px-4">Paket</th>
                            <th className="py-3 px-4 text-right">Siswa</th>
                            <th className="py-3 px-4">Status</th>
                            <th className="py-3 px-4 text-right">Aksi</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200/70 dark:divide-white/8 text-sm">
                          {visibleSchools.map((item) => (
                            <tr
                              key={item.id}
                              className="hover:bg-slate-100/70 dark:hover:bg-white/[0.03] transition-colors"
                            >
                              <td className="py-3 px-4 font-semibold text-slate-900 dark:text-white">
                                {item.name}
                              </td>
                              <td className="py-3 px-4 font-mono-num text-xs text-slate-600 dark:text-zinc-300">
                                {item.npsn}
                              </td>
                              <td className="py-3 px-4 text-slate-700 dark:text-zinc-300">
                                {item.level}
                              </td>
                              <td className="py-3 px-4 text-slate-600 dark:text-zinc-400">
                                {item.city}
                              </td>
                              <td className="py-3 px-4 text-slate-700 dark:text-zinc-300">
                                {item.plan}
                              </td>
                              <td className="py-3 px-4 text-right font-mono-num text-slate-900 dark:text-white">
                                {item.studentCount.toLocaleString('id-ID')}
                              </td>
                              <td className="py-3 px-4">
                                {renderStatusIndicator(
                                  item.status,
                                  item.status === 'Aktif'
                                    ? 'green'
                                    : item.status === 'Uji Coba'
                                      ? 'amber'
                                      : 'crimson'
                                )}
                              </td>
                              <td className="py-3 px-4 text-right">
                                <div className="inline-flex items-center gap-1.5">
                                  <button
                                    type="button"
                                    aria-label={`Ubah ${item.name}`}
                                    onClick={() => {
                                      setEditingSchool(item);
                                      setModalOpen(true);
                                    }}
                                    className="w-8 h-8 rounded-lg border border-slate-200 bg-white hover:bg-slate-100 text-slate-700 dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10 dark:text-zinc-200 inline-flex items-center justify-center cursor-pointer"
                                  >
                                    <Pencil className="w-3.5 h-3.5" />
                                  </button>
                                  <button
                                    type="button"
                                    aria-label={`Hapus ${item.name}`}
                                    onClick={() =>
                                      setDeleteTarget({
                                        entity: 'schools',
                                        id: item.id,
                                        label: item.name,
                                      })
                                    }
                                    className="w-8 h-8 rounded-lg border border-slate-200 bg-white hover:bg-red-50 text-red-600 dark:border-white/10 dark:bg-white/5 dark:hover:bg-red-950/40 dark:text-red-400 inline-flex items-center justify-center cursor-pointer"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )
                )}

                {/* STUDENTS TABLE */}
                {activeTab === 'students' && (
                  visibleStudents.length === 0 ? (
                    <div className="p-10 text-center space-y-3">
                      <p className="text-sm text-slate-600 dark:text-zinc-400">
                        Belum ada data siswa yang sesuai filter.
                      </p>
                      <button
                        type="button"
                        onClick={openCreateModal}
                        className="px-4 py-2 rounded-xl bg-wnata-gradient text-white text-xs font-semibold cursor-pointer"
                      >
                        Tambah Siswa Pertama
                      </button>
                    </div>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="border-b border-slate-200 dark:border-white/10 text-xs font-semibold text-slate-500 dark:text-zinc-400">
                            <th className="py-3 px-4">Nama Siswa</th>
                            <th className="py-3 px-4">NISN</th>
                            <th className="py-3 px-4">Sekolah</th>
                            <th className="py-3 px-4">Kelas</th>
                            <th className="py-3 px-4 text-right">SPP / Bulan</th>
                            <th className="py-3 px-4">Status SPP</th>
                            <th className="py-3 px-4 text-right">Aksi</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200/70 dark:divide-white/8 text-sm">
                          {visibleStudents.map((item) => (
                            <tr
                              key={item.id}
                              className="hover:bg-slate-100/70 dark:hover:bg-white/[0.03] transition-colors"
                            >
                              <td className="py-3 px-4 font-semibold text-slate-900 dark:text-white">
                                {item.fullName}
                              </td>
                              <td className="py-3 px-4 font-mono-num text-xs text-slate-600 dark:text-zinc-300">
                                {item.nisn}
                              </td>
                              <td className="py-3 px-4 text-slate-700 dark:text-zinc-300">
                                {item.schoolName}
                              </td>
                              <td className="py-3 px-4 text-slate-600 dark:text-zinc-400">
                                {item.grade}
                              </td>
                              <td className="py-3 px-4 text-right font-mono-num text-slate-900 dark:text-white">
                                {formatRupiah(item.sppAmount)}
                              </td>
                              <td className="py-3 px-4">
                                {renderStatusIndicator(
                                  item.sppStatus,
                                  item.sppStatus === 'Lunas'
                                    ? 'green'
                                    : item.sppStatus === 'Menunggu'
                                      ? 'amber'
                                      : 'crimson'
                                )}
                              </td>
                              <td className="py-3 px-4 text-right">
                                <div className="inline-flex items-center gap-1.5">
                                  <button
                                    type="button"
                                    aria-label={`Ubah ${item.fullName}`}
                                    onClick={() => {
                                      setEditingStudent(item);
                                      setModalOpen(true);
                                    }}
                                    className="w-8 h-8 rounded-lg border border-slate-200 bg-white hover:bg-slate-100 text-slate-700 dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10 dark:text-zinc-200 inline-flex items-center justify-center cursor-pointer"
                                  >
                                    <Pencil className="w-3.5 h-3.5" />
                                  </button>
                                  <button
                                    type="button"
                                    aria-label={`Hapus ${item.fullName}`}
                                    onClick={() =>
                                      setDeleteTarget({
                                        entity: 'students',
                                        id: item.id,
                                        label: item.fullName,
                                      })
                                    }
                                    className="w-8 h-8 rounded-lg border border-slate-200 bg-white hover:bg-red-50 text-red-600 dark:border-white/10 dark:bg-white/5 dark:hover:bg-red-950/40 dark:text-red-400 inline-flex items-center justify-center cursor-pointer"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )
                )}

                {/* DEMO REQUESTS TABLE */}
                {activeTab === 'demos' && (
                  visibleDemos.length === 0 ? (
                    <div className="p-10 text-center space-y-3">
                      <p className="text-sm text-slate-600 dark:text-zinc-400">
                        Belum ada permintaan demo yang sesuai filter.
                      </p>
                      <button
                        type="button"
                        onClick={openCreateModal}
                        className="px-4 py-2 rounded-xl bg-wnata-gradient text-white text-xs font-semibold cursor-pointer"
                      >
                        Catat Permintaan Demo
                      </button>
                    </div>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="border-b border-slate-200 dark:border-white/10 text-xs font-semibold text-slate-500 dark:text-zinc-400">
                            <th className="py-3 px-4">Ref</th>
                            <th className="py-3 px-4">Sekolah / Yayasan</th>
                            <th className="py-3 px-4">PIC &amp; Kontak</th>
                            <th className="py-3 px-4">Paket</th>
                            <th className="py-3 px-4">Status</th>
                            <th className="py-3 px-4 text-right">Aksi</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200/70 dark:divide-white/8 text-sm">
                          {visibleDemos.map((item) => (
                            <tr
                              key={item.id}
                              className="hover:bg-slate-100/70 dark:hover:bg-white/[0.03] transition-colors"
                            >
                              <td className="py-3 px-4 font-mono-num text-xs text-orange-600 dark:text-orange-400 font-semibold">
                                {item.referenceCode}
                              </td>
                              <td className="py-3 px-4 font-semibold text-slate-900 dark:text-white">
                                <div>{item.schoolName}</div>
                                <div className="text-xs font-normal text-slate-500 dark:text-zinc-400">
                                  {item.studentCount} siswa
                                </div>
                              </td>
                              <td className="py-3 px-4">
                                <div className="font-medium text-slate-800 dark:text-zinc-200">
                                  {item.picName}
                                </div>
                                <div className="text-xs text-slate-500 dark:text-zinc-400">
                                  {item.email} · {item.phone}
                                </div>
                              </td>
                              <td className="py-3 px-4 text-slate-700 dark:text-zinc-300">
                                {item.selectedPlan}
                              </td>
                              <td className="py-3 px-4">
                                {renderStatusIndicator(
                                  item.status,
                                  item.status === 'Selesai'
                                    ? 'green'
                                    : item.status === 'Dijadwalkan'
                                      ? 'amber'
                                      : 'orange'
                                )}
                              </td>
                              <td className="py-3 px-4 text-right">
                                <div className="inline-flex items-center gap-1.5">
                                  <button
                                    type="button"
                                    aria-label={`Ubah ${item.schoolName}`}
                                    onClick={() => {
                                      setEditingDemo(item);
                                      setModalOpen(true);
                                    }}
                                    className="w-8 h-8 rounded-lg border border-slate-200 bg-white hover:bg-slate-100 text-slate-700 dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10 dark:text-zinc-200 inline-flex items-center justify-center cursor-pointer"
                                  >
                                    <Pencil className="w-3.5 h-3.5" />
                                  </button>
                                  <button
                                    type="button"
                                    aria-label={`Hapus ${item.schoolName}`}
                                    onClick={() =>
                                      setDeleteTarget({
                                        entity: 'demos',
                                        id: item.id,
                                        label: item.schoolName,
                                      })
                                    }
                                    className="w-8 h-8 rounded-lg border border-slate-200 bg-white hover:bg-red-50 text-red-600 dark:border-white/10 dark:bg-white/5 dark:hover:bg-red-950/40 dark:text-red-400 inline-flex items-center justify-center cursor-pointer"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )
                )}
              </>
            )}
          </div>
        </main>
      </div>

      {/* Create / Edit Modal */}
      <AdminCrudModal
        isOpen={modalOpen}
        entity={activeTab}
        editingSchool={editingSchool}
        editingStudent={editingStudent}
        editingDemo={editingDemo}
        schools={schools}
        saving={saving}
        onClose={() => {
          setModalOpen(false);
          setEditingSchool(null);
          setEditingStudent(null);
          setEditingDemo(null);
        }}
        onSaveSchool={handleSaveSchool}
        onSaveStudent={handleSaveStudent}
        onSaveDemo={handleSaveDemo}
      />

      {/* Delete Confirmation Modal */}
      {deleteTarget && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="delete-confirm-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 dark:bg-black/75 backdrop-blur-md"
          onClick={() => setDeleteTarget(null)}
        >
          <div
            className="w-full max-w-md liquid-glass-nav rounded-3xl p-6 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <h2
              id="delete-confirm-title"
              className="font-display font-bold text-lg text-slate-900 dark:text-white"
            >
              Konfirmasi Penghapusan
            </h2>
            <p className="text-sm text-slate-600 dark:text-zinc-300 leading-relaxed">
              Apakah Anda yakin ingin menghapus data{' '}
              <strong className="text-slate-900 dark:text-white">{deleteTarget.label}</strong>?
              Tindakan ini tidak dapat dibatalkan.
            </p>
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                className="px-4 py-2 rounded-xl border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 dark:border-white/12 dark:bg-white/5 dark:text-zinc-200 text-sm font-medium cursor-pointer"
              >
                Batal
              </button>
              <button
                type="button"
                disabled={saving}
                onClick={handleConfirmDelete}
                className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-sm font-semibold cursor-pointer disabled:opacity-60"
              >
                {saving ? 'Menghapus...' : 'Ya, Hapus Data'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
