import React, { useEffect, useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { submitPublicDemoRequest } from '../services/adminStorage';
import {
  DemoFormErrors,
  DemoFormInput,
  generateDemoReference,
  validateDemoForm,
} from '../utils/wnataLogic';

interface DemoModalProps {
  isOpen: boolean;
  initialPlan: string;
  onClose: () => void;
}

export const DemoModal: React.FC<DemoModalProps> = ({ isOpen, initialPlan, onClose }) => {
  const [form, setForm] = useState<DemoFormInput>({
    schoolName: '',
    picName: '',
    role: 'Kepala Sekolah',
    email: '',
    phone: '',
    studentCount: '300-1000',
    selectedPlan: initialPlan || 'Growth Terpadu',
  });
  const [errors, setErrors] = useState<DemoFormErrors>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    setForm((prev) => ({ ...prev, selectedPlan: initialPlan || 'Growth Terpadu' }));
  }, [initialPlan]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateDemoForm(form);
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }
    setErrors({});
    setSubmitting(true);
    const refCode = generateDemoReference(form.schoolName);
    await submitPublicDemoRequest({
      schoolName: form.schoolName.trim(),
      picName: form.picName.trim(),
      role: form.role,
      email: form.email.trim(),
      phone: form.phone.trim(),
      studentCount: form.studentCount,
      selectedPlan: form.selectedPlan,
      referenceCode: refCode,
    });
    setSubmitting(false);
    setSubmittedRef(refCode);
  };

  const handleResetAndClose = () => {
    setSubmittedRef(null);
    setErrors({});
    setForm({
      schoolName: '',
      picName: '',
      role: 'Kepala Sekolah',
      email: '',
      phone: '',
      studentCount: '300-1000',
      selectedPlan: initialPlan || 'Growth Terpadu',
    });
    onClose();
  };

  const inputClass =
    'w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-300 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-orange-500 dark:bg-black/50 dark:border-white/12 dark:text-white dark:placeholder:text-zinc-500 dark:focus:border-orange-500';
  const selectClass =
    'w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-300 text-sm text-slate-900 focus:outline-none focus:border-orange-500 dark:bg-zinc-950 dark:border-white/12 dark:text-white dark:focus:border-orange-500';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="demo-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 dark:bg-black/75 backdrop-blur-md"
      onClick={handleResetAndClose}
    >
      <div
        className="w-full max-w-lg liquid-glass-nav rounded-3xl p-6 sm:p-8 text-slate-900 dark:text-zinc-100 max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-200 dark:border-white/10">
          <div>
            <p className="text-xs font-semibold text-orange-600 dark:text-orange-400">
              Konsultasi &amp; Uji Coba Gratis
            </p>
            <h3
              id="demo-modal-title"
              className="font-display font-bold text-2xl text-slate-900 dark:text-white mt-0.5"
            >
              Jadwalkan Demo WNATA
            </h3>
          </div>
          <button
            type="button"
            onClick={handleResetAndClose}
            aria-label="Tutup formulir demo"
            className="w-9 h-9 rounded-xl border border-slate-200 bg-white/80 hover:bg-slate-100 text-slate-700 dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10 dark:text-zinc-300 flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {submittedRef ? (
          <div className="py-8 text-center space-y-4">
            <div className="w-14 h-14 rounded-2xl bg-wnata-gradient mx-auto flex items-center justify-center shadow-lg shadow-orange-600/30">
              <CheckCircle2 className="w-7 h-7 text-white" aria-hidden="true" />
            </div>
            <h4 className="font-display font-bold text-xl text-slate-900 dark:text-white">
              Permintaan Demo Terdaftar
            </h4>
            <p className="text-sm text-slate-600 dark:text-zinc-300 leading-relaxed">
              Terima kasih, <strong className="text-slate-900 dark:text-white">{form.picName}</strong>.
              Tim implementasi WNATA akan menghubungi perwakilan{' '}
              <strong className="text-slate-900 dark:text-white">{form.schoolName}</strong> melalui
              WhatsApp atau email dalam 1x24 jam kerja.
            </p>
            <div className="rounded-2xl border border-slate-200 bg-slate-50 dark:border-white/10 dark:bg-white/[0.04] p-4 text-left space-y-1.5">
              <div className="flex justify-between text-xs">
                <span className="text-slate-500 dark:text-zinc-400">Kode Referensi</span>
                <span className="font-mono-num font-bold text-orange-600 dark:text-orange-300">
                  {submittedRef}
                </span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-slate-500 dark:text-zinc-400">Paket Pilihan</span>
                <span className="font-semibold text-slate-900 dark:text-white">
                  {form.selectedPlan}
                </span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-slate-500 dark:text-zinc-400">Estimasi Siswa</span>
                <span className="font-semibold text-slate-900 dark:text-white">
                  {form.studentCount} siswa
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={handleResetAndClose}
              className="w-full mt-2 px-5 py-3 rounded-xl bg-wnata-gradient text-white text-sm font-semibold cursor-pointer"
            >
              Selesai
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="pt-5 space-y-4">
            <div>
              <label
                htmlFor="schoolName"
                className="block text-xs font-medium text-slate-700 dark:text-zinc-300 mb-1.5"
              >
                Nama Sekolah / Yayasan
              </label>
              <input
                id="schoolName"
                type="text"
                value={form.schoolName}
                onChange={(e) => setForm({ ...form, schoolName: e.target.value })}
                placeholder="Contoh: SMA Negeri 1 Nusantara"
                className={inputClass}
              />
              {errors.schoolName && (
                <p className="mt-1 text-xs text-red-600 dark:text-orange-300" role="alert">
                  {errors.schoolName}
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="picName"
                  className="block text-xs font-medium text-slate-700 dark:text-zinc-300 mb-1.5"
                >
                  Nama Penanggung Jawab
                </label>
                <input
                  id="picName"
                  type="text"
                  value={form.picName}
                  onChange={(e) => setForm({ ...form, picName: e.target.value })}
                  placeholder="Nama lengkap"
                  className={inputClass}
                />
                {errors.picName && (
                  <p className="mt-1 text-xs text-red-600 dark:text-orange-300" role="alert">
                    {errors.picName}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="picRole"
                  className="block text-xs font-medium text-slate-700 dark:text-zinc-300 mb-1.5"
                >
                  Jabatan
                </label>
                <select
                  id="picRole"
                  value={form.role}
                  onChange={(e) => setForm({ ...form, role: e.target.value })}
                  className={selectClass}
                >
                  <option value="Kepala Sekolah">Kepala Sekolah</option>
                  <option value="Wakil Kepala / Kurikulum">Wakil Kepala / Kurikulum</option>
                  <option value="Ketua / Pengurus Yayasan">Ketua / Pengurus Yayasan</option>
                  <option value="Operator / Tim IT Sekolah">Operator / Tim IT Sekolah</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="email"
                  className="block text-xs font-medium text-slate-700 dark:text-zinc-300 mb-1.5"
                >
                  Email Resmi Sekolah
                </label>
                <input
                  id="email"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="admin@sekolah.sch.id"
                  className={inputClass}
                />
                {errors.email && (
                  <p className="mt-1 text-xs text-red-600 dark:text-orange-300" role="alert">
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="phone"
                  className="block text-xs font-medium text-slate-700 dark:text-zinc-300 mb-1.5"
                >
                  Nomor WhatsApp
                </label>
                <input
                  id="phone"
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="081234567890"
                  className={inputClass}
                />
                {errors.phone && (
                  <p className="mt-1 text-xs text-red-600 dark:text-orange-300" role="alert">
                    {errors.phone}
                  </p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="studentCount"
                  className="block text-xs font-medium text-slate-700 dark:text-zinc-300 mb-1.5"
                >
                  Jumlah Siswa Aktif
                </label>
                <select
                  id="studentCount"
                  value={form.studentCount}
                  onChange={(e) => setForm({ ...form, studentCount: e.target.value })}
                  className={selectClass}
                >
                  <option value="< 300">Kurang dari 300 siswa</option>
                  <option value="300-1000">300 – 1.000 siswa</option>
                  <option value="> 1000">Lebih dari 1.000 siswa</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="selectedPlan"
                  className="block text-xs font-medium text-slate-700 dark:text-zinc-300 mb-1.5"
                >
                  Paket yang Diminati
                </label>
                <select
                  id="selectedPlan"
                  value={form.selectedPlan}
                  onChange={(e) => setForm({ ...form, selectedPlan: e.target.value })}
                  className={selectClass}
                >
                  <option value="Starter Sekolah">Starter Sekolah</option>
                  <option value="Growth Terpadu">Growth Terpadu</option>
                  <option value="Enterprise Yayasan">Enterprise Yayasan</option>
                  <option value="Konsultasi Sekolah">Konsultasi Sekolah</option>
                </select>
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full mt-2 px-5 py-3 rounded-xl bg-wnata-gradient text-white text-sm font-semibold shadow-lg shadow-orange-600/25 hover:brightness-110 active:scale-[0.99] transition-all cursor-pointer liquid-pill-btn focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 disabled:opacity-60"
            >
              {submitting ? 'Mengirim...' : 'Kirim Permintaan Demo'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
