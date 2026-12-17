import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import {
  DemoAdminInput,
  DemoRequestRecord,
  DemoRequestStatus,
  SchoolInput,
  SchoolLevel,
  SchoolPlan,
  SchoolRecord,
  SchoolStatus,
  SppStatus,
  StudentInput,
  StudentRecord,
  validateDemoAdminInput,
  validateSchoolInput,
  validateStudentInput,
} from '../../utils/adminLogic';

export type AdminEntityTab = 'schools' | 'students' | 'demos';

interface AdminCrudModalProps {
  isOpen: boolean;
  entity: AdminEntityTab;
  editingSchool: SchoolRecord | null;
  editingStudent: StudentRecord | null;
  editingDemo: DemoRequestRecord | null;
  schools: SchoolRecord[];
  saving: boolean;
  onClose: () => void;
  onSaveSchool: (input: SchoolInput, editingId?: string) => Promise<void>;
  onSaveStudent: (input: StudentInput, editingId?: string) => Promise<void>;
  onSaveDemo: (input: DemoAdminInput, editingId?: string) => Promise<void>;
}

export const AdminCrudModal: React.FC<AdminCrudModalProps> = ({
  isOpen,
  entity,
  editingSchool,
  editingStudent,
  editingDemo,
  schools,
  saving,
  onClose,
  onSaveSchool,
  onSaveStudent,
  onSaveDemo,
}) => {
  const [schoolForm, setSchoolForm] = useState<SchoolInput>({
    name: '',
    npsn: '',
    level: 'SMA',
    plan: 'Growth Terpadu',
    studentCount: 500,
    city: '',
    status: 'Aktif',
  });

  const [studentForm, setStudentForm] = useState<StudentInput>({
    nisn: '',
    fullName: '',
    schoolId: '',
    schoolName: '',
    grade: '',
    sppStatus: 'Lunas',
    sppAmount: 450000,
  });

  const [demoForm, setDemoForm] = useState<DemoAdminInput>({
    schoolName: '',
    picName: '',
    role: 'Kepala Sekolah',
    email: '',
    phone: '',
    studentCount: '300-1000',
    selectedPlan: 'Growth Terpadu',
    status: 'Baru',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    setErrors({});
    if (entity === 'schools') {
      if (editingSchool) {
        setSchoolForm({
          name: editingSchool.name,
          npsn: editingSchool.npsn,
          level: editingSchool.level,
          plan: editingSchool.plan,
          studentCount: editingSchool.studentCount,
          city: editingSchool.city,
          status: editingSchool.status,
        });
      } else {
        setSchoolForm({
          name: '',
          npsn: '',
          level: 'SMA',
          plan: 'Growth Terpadu',
          studentCount: 500,
          city: '',
          status: 'Aktif',
        });
      }
    } else if (entity === 'students') {
      if (editingStudent) {
        setStudentForm({
          nisn: editingStudent.nisn,
          fullName: editingStudent.fullName,
          schoolId: editingStudent.schoolId,
          schoolName: editingStudent.schoolName,
          grade: editingStudent.grade,
          sppStatus: editingStudent.sppStatus,
          sppAmount: editingStudent.sppAmount,
        });
      } else {
        const firstSchool = schools[0];
        setStudentForm({
          nisn: '',
          fullName: '',
          schoolId: firstSchool?.id ?? '',
          schoolName: firstSchool?.name ?? '',
          grade: '',
          sppStatus: 'Menunggu',
          sppAmount: 450000,
        });
      }
    } else if (entity === 'demos') {
      if (editingDemo) {
        setDemoForm({
          schoolName: editingDemo.schoolName,
          picName: editingDemo.picName,
          role: editingDemo.role,
          email: editingDemo.email,
          phone: editingDemo.phone,
          studentCount: editingDemo.studentCount,
          selectedPlan: editingDemo.selectedPlan,
          status: editingDemo.status,
        });
      } else {
        setDemoForm({
          schoolName: '',
          picName: '',
          role: 'Kepala Sekolah',
          email: '',
          phone: '',
          studentCount: '300-1000',
          selectedPlan: 'Growth Terpadu',
          status: 'Baru',
        });
      }
    }
  }, [isOpen, entity, editingSchool, editingStudent, editingDemo, schools]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const isEditing =
    (entity === 'schools' && Boolean(editingSchool)) ||
    (entity === 'students' && Boolean(editingStudent)) ||
    (entity === 'demos' && Boolean(editingDemo));

  const titleMap: Record<AdminEntityTab, string> = {
    schools: isEditing ? 'Ubah Data Sekolah' : 'Tambah Sekolah Mitra',
    students: isEditing ? 'Ubah Data Siswa & SPP' : 'Tambah Siswa Baru',
    demos: isEditing ? 'Perbarui Permintaan Demo' : 'Tambah Permintaan Demo',
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (entity === 'schools') {
      const val = validateSchoolInput(schoolForm);
      if (Object.keys(val).length > 0) {
        setErrors(val);
        return;
      }
      await onSaveSchool(
        {
          ...schoolForm,
          name: schoolForm.name.trim(),
          npsn: schoolForm.npsn.trim(),
          city: schoolForm.city.trim(),
        },
        editingSchool?.id
      );
    } else if (entity === 'students') {
      const val = validateStudentInput(studentForm);
      if (Object.keys(val).length > 0) {
        setErrors(val);
        return;
      }
      const matchedSchool = schools.find((s) => s.id === studentForm.schoolId);
      await onSaveStudent(
        {
          ...studentForm,
          nisn: studentForm.nisn.trim(),
          fullName: studentForm.fullName.trim(),
          schoolName: matchedSchool?.name ?? studentForm.schoolName,
          grade: studentForm.grade.trim(),
        },
        editingStudent?.id
      );
    } else {
      const val = validateDemoAdminInput(demoForm);
      if (Object.keys(val).length > 0) {
        setErrors(val);
        return;
      }
      await onSaveDemo(
        {
          ...demoForm,
          schoolName: demoForm.schoolName.trim(),
          picName: demoForm.picName.trim(),
          email: demoForm.email.trim(),
          phone: demoForm.phone.trim(),
        },
        editingDemo?.id
      );
    }
  };

  const inputClass =
    'w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-300 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-orange-500 dark:bg-zinc-950 dark:border-white/12 dark:text-white dark:placeholder:text-zinc-500';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="crud-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 dark:bg-black/75 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg liquid-glass-nav rounded-3xl p-6 sm:p-8 text-slate-900 dark:text-zinc-100 max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-white/10">
          <h2 id="crud-modal-title" className="font-display font-bold text-xl text-slate-900 dark:text-white">
            {titleMap[entity]}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup modal formulir"
            className="w-9 h-9 rounded-xl border border-slate-200 bg-white/80 hover:bg-slate-100 text-slate-700 dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10 dark:text-zinc-300 flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate className="pt-5 space-y-4">
          {entity === 'schools' && (
            <>
              <div>
                <label htmlFor="crud-school-name" className="block text-xs font-medium text-slate-700 dark:text-zinc-300 mb-1">
                  Nama Sekolah / Yayasan
                </label>
                <input
                  id="crud-school-name"
                  type="text"
                  value={schoolForm.name}
                  onChange={(e) => setSchoolForm({ ...schoolForm, name: e.target.value })}
                  placeholder="Contoh: SMA Negeri 1 Malang"
                  className={inputClass}
                />
                {errors.name && <p className="mt-1 text-xs text-red-600 dark:text-orange-300" role="alert">{errors.name}</p>}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="crud-school-npsn" className="block text-xs font-medium text-slate-700 dark:text-zinc-300 mb-1">
                    NPSN / Kode Unit
                  </label>
                  <input
                    id="crud-school-npsn"
                    type="text"
                    value={schoolForm.npsn}
                    onChange={(e) => setSchoolForm({ ...schoolForm, npsn: e.target.value })}
                    placeholder="20533610"
                    className={inputClass}
                  />
                  {errors.npsn && <p className="mt-1 text-xs text-red-600 dark:text-orange-300" role="alert">{errors.npsn}</p>}
                </div>

                <div>
                  <label htmlFor="crud-school-city" className="block text-xs font-medium text-slate-700 dark:text-zinc-300 mb-1">
                    Kota / Kabupaten
                  </label>
                  <input
                    id="crud-school-city"
                    type="text"
                    value={schoolForm.city}
                    onChange={(e) => setSchoolForm({ ...schoolForm, city: e.target.value })}
                    placeholder="Malang"
                    className={inputClass}
                  />
                  {errors.city && <p className="mt-1 text-xs text-red-600 dark:text-orange-300" role="alert">{errors.city}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="crud-school-level" className="block text-xs font-medium text-slate-700 dark:text-zinc-300 mb-1">
                    Jenjang
                  </label>
                  <select
                    id="crud-school-level"
                    value={schoolForm.level}
                    onChange={(e) => setSchoolForm({ ...schoolForm, level: e.target.value as SchoolLevel })}
                    className={inputClass}
                  >
                    <option value="SD">SD</option>
                    <option value="SMP">SMP</option>
                    <option value="SMA">SMA</option>
                    <option value="SMK">SMK</option>
                    <option value="Madrasah">Madrasah</option>
                    <option value="Yayasan">Yayasan</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="crud-school-students" className="block text-xs font-medium text-slate-700 dark:text-zinc-300 mb-1">
                    Jumlah Siswa
                  </label>
                  <input
                    id="crud-school-students"
                    type="number"
                    min={1}
                    value={schoolForm.studentCount}
                    onChange={(e) => setSchoolForm({ ...schoolForm, studentCount: Number(e.target.value) })}
                    className={inputClass}
                  />
                  {errors.studentCount && <p className="mt-1 text-xs text-red-600 dark:text-orange-300" role="alert">{errors.studentCount}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="crud-school-plan" className="block text-xs font-medium text-slate-700 dark:text-zinc-300 mb-1">
                    Paket Langganan
                  </label>
                  <select
                    id="crud-school-plan"
                    value={schoolForm.plan}
                    onChange={(e) => setSchoolForm({ ...schoolForm, plan: e.target.value as SchoolPlan })}
                    className={inputClass}
                  >
                    <option value="Starter Sekolah">Starter Sekolah</option>
                    <option value="Growth Terpadu">Growth Terpadu</option>
                    <option value="Enterprise Yayasan">Enterprise Yayasan</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="crud-school-status" className="block text-xs font-medium text-slate-700 dark:text-zinc-300 mb-1">
                    Status Operasional
                  </label>
                  <select
                    id="crud-school-status"
                    value={schoolForm.status}
                    onChange={(e) => setSchoolForm({ ...schoolForm, status: e.target.value as SchoolStatus })}
                    className={inputClass}
                  >
                    <option value="Aktif">Aktif</option>
                    <option value="Uji Coba">Uji Coba</option>
                    <option value="Nonaktif">Nonaktif</option>
                  </select>
                </div>
              </div>
            </>
          )}

          {entity === 'students' && (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="crud-stu-nisn" className="block text-xs font-medium text-slate-700 dark:text-zinc-300 mb-1">
                    NISN
                  </label>
                  <input
                    id="crud-stu-nisn"
                    type="text"
                    value={studentForm.nisn}
                    onChange={(e) => setStudentForm({ ...studentForm, nisn: e.target.value })}
                    placeholder="00841109"
                    className={inputClass}
                  />
                  {errors.nisn && <p className="mt-1 text-xs text-red-600 dark:text-orange-300" role="alert">{errors.nisn}</p>}
                </div>

                <div>
                  <label htmlFor="crud-stu-grade" className="block text-xs font-medium text-slate-700 dark:text-zinc-300 mb-1">
                    Kelas / Rombel
                  </label>
                  <input
                    id="crud-stu-grade"
                    type="text"
                    value={studentForm.grade}
                    onChange={(e) => setStudentForm({ ...studentForm, grade: e.target.value })}
                    placeholder="XII IPA 1"
                    className={inputClass}
                  />
                  {errors.grade && <p className="mt-1 text-xs text-red-600 dark:text-orange-300" role="alert">{errors.grade}</p>}
                </div>
              </div>

              <div>
                <label htmlFor="crud-stu-name" className="block text-xs font-medium text-slate-700 dark:text-zinc-300 mb-1">
                  Nama Lengkap Siswa
                </label>
                <input
                  id="crud-stu-name"
                  type="text"
                  value={studentForm.fullName}
                  onChange={(e) => setStudentForm({ ...studentForm, fullName: e.target.value })}
                  placeholder="Nama lengkap sesuai data dapodik"
                  className={inputClass}
                />
                {errors.fullName && <p className="mt-1 text-xs text-red-600 dark:text-orange-300" role="alert">{errors.fullName}</p>}
              </div>

              <div>
                <label htmlFor="crud-stu-school" className="block text-xs font-medium text-slate-700 dark:text-zinc-300 mb-1">
                  Sekolah Asal
                </label>
                <select
                  id="crud-stu-school"
                  value={studentForm.schoolId}
                  onChange={(e) => {
                    const selected = schools.find((s) => s.id === e.target.value);
                    setStudentForm({
                      ...studentForm,
                      schoolId: e.target.value,
                      schoolName: selected?.name ?? '',
                    });
                  }}
                  className={inputClass}
                >
                  {schools.length === 0 ? (
                    <option value="">Belum ada sekolah — tambahkan sekolah dulu</option>
                  ) : (
                    schools.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name}
                      </option>
                    ))
                  )}
                </select>
                {errors.schoolId && <p className="mt-1 text-xs text-red-600 dark:text-orange-300" role="alert">{errors.schoolId}</p>}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="crud-stu-spp" className="block text-xs font-medium text-slate-700 dark:text-zinc-300 mb-1">
                    Nominal SPP (Rp)
                  </label>
                  <input
                    id="crud-stu-spp"
                    type="number"
                    min={0}
                    step={10000}
                    value={studentForm.sppAmount}
                    onChange={(e) => setStudentForm({ ...studentForm, sppAmount: Number(e.target.value) })}
                    className={inputClass}
                  />
                  {errors.sppAmount && <p className="mt-1 text-xs text-red-600 dark:text-orange-300" role="alert">{errors.sppAmount}</p>}
                </div>

                <div>
                  <label htmlFor="crud-stu-status" className="block text-xs font-medium text-slate-700 dark:text-zinc-300 mb-1">
                    Status SPP
                  </label>
                  <select
                    id="crud-stu-status"
                    value={studentForm.sppStatus}
                    onChange={(e) => setStudentForm({ ...studentForm, sppStatus: e.target.value as SppStatus })}
                    className={inputClass}
                  >
                    <option value="Lunas">Lunas</option>
                    <option value="Menunggu">Menunggu</option>
                    <option value="Menunggak">Menunggak</option>
                  </select>
                </div>
              </div>
            </>
          )}

          {entity === 'demos' && (
            <>
              <div>
                <label htmlFor="crud-demo-school" className="block text-xs font-medium text-slate-700 dark:text-zinc-300 mb-1">
                  Nama Sekolah / Yayasan
                </label>
                <input
                  id="crud-demo-school"
                  type="text"
                  value={demoForm.schoolName}
                  onChange={(e) => setDemoForm({ ...demoForm, schoolName: e.target.value })}
                  className={inputClass}
                />
                {errors.schoolName && <p className="mt-1 text-xs text-red-600 dark:text-orange-300" role="alert">{errors.schoolName}</p>}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="crud-demo-pic" className="block text-xs font-medium text-slate-700 dark:text-zinc-300 mb-1">
                    Nama PIC
                  </label>
                  <input
                    id="crud-demo-pic"
                    type="text"
                    value={demoForm.picName}
                    onChange={(e) => setDemoForm({ ...demoForm, picName: e.target.value })}
                    className={inputClass}
                  />
                  {errors.picName && <p className="mt-1 text-xs text-red-600 dark:text-orange-300" role="alert">{errors.picName}</p>}
                </div>

                <div>
                  <label htmlFor="crud-demo-role" className="block text-xs font-medium text-slate-700 dark:text-zinc-300 mb-1">
                    Jabatan
                  </label>
                  <input
                    id="crud-demo-role"
                    type="text"
                    value={demoForm.role}
                    onChange={(e) => setDemoForm({ ...demoForm, role: e.target.value })}
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="crud-demo-email" className="block text-xs font-medium text-slate-700 dark:text-zinc-300 mb-1">
                    Email
                  </label>
                  <input
                    id="crud-demo-email"
                    type="email"
                    value={demoForm.email}
                    onChange={(e) => setDemoForm({ ...demoForm, email: e.target.value })}
                    className={inputClass}
                  />
                  {errors.email && <p className="mt-1 text-xs text-red-600 dark:text-orange-300" role="alert">{errors.email}</p>}
                </div>

                <div>
                  <label htmlFor="crud-demo-phone" className="block text-xs font-medium text-slate-700 dark:text-zinc-300 mb-1">
                    Nomor WhatsApp
                  </label>
                  <input
                    id="crud-demo-phone"
                    type="tel"
                    value={demoForm.phone}
                    onChange={(e) => setDemoForm({ ...demoForm, phone: e.target.value })}
                    className={inputClass}
                  />
                  {errors.phone && <p className="mt-1 text-xs text-red-600 dark:text-orange-300" role="alert">{errors.phone}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="crud-demo-plan" className="block text-xs font-medium text-slate-700 dark:text-zinc-300 mb-1">
                    Paket Pilihan
                  </label>
                  <select
                    id="crud-demo-plan"
                    value={demoForm.selectedPlan}
                    onChange={(e) => setDemoForm({ ...demoForm, selectedPlan: e.target.value })}
                    className={inputClass}
                  >
                    <option value="Starter Sekolah">Starter Sekolah</option>
                    <option value="Growth Terpadu">Growth Terpadu</option>
                    <option value="Enterprise Yayasan">Enterprise Yayasan</option>
                    <option value="Konsultasi Sekolah">Konsultasi Sekolah</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="crud-demo-status" className="block text-xs font-medium text-slate-700 dark:text-zinc-300 mb-1">
                    Status Tindak Lanjut
                  </label>
                  <select
                    id="crud-demo-status"
                    value={demoForm.status}
                    onChange={(e) => setDemoForm({ ...demoForm, status: e.target.value as DemoRequestStatus })}
                    className={inputClass}
                  >
                    <option value="Baru">Baru</option>
                    <option value="Dijadwalkan">Dijadwalkan</option>
                    <option value="Selesai">Selesai</option>
                  </select>
                </div>
              </div>
            </>
          )}

          <div className="pt-4 border-t border-slate-200 dark:border-white/10 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 dark:border-white/12 dark:bg-white/5 dark:text-zinc-200 dark:hover:bg-white/10 text-sm font-medium cursor-pointer"
            >
              Batal
            </button>
            <button
              type="submit"
              disabled={saving}
              className="px-5 py-2.5 rounded-xl bg-wnata-gradient text-white text-sm font-semibold shadow-lg shadow-orange-600/20 hover:brightness-110 cursor-pointer disabled:opacity-60"
            >
              {saving ? 'Menyimpan...' : isEditing ? 'Simpan Perubahan' : 'Simpan Data'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
