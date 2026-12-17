export type SchoolLevel = 'SD' | 'SMP' | 'SMA' | 'SMK' | 'Madrasah' | 'Yayasan';
export type SchoolPlan = 'Starter Sekolah' | 'Growth Terpadu' | 'Enterprise Yayasan';
export type SchoolStatus = 'Aktif' | 'Uji Coba' | 'Nonaktif';
export type SppStatus = 'Lunas' | 'Menunggu' | 'Menunggak';
export type DemoRequestStatus = 'Baru' | 'Dijadwalkan' | 'Selesai';

export interface SchoolRecord {
  id: string;
  name: string;
  npsn: string;
  level: SchoolLevel;
  plan: SchoolPlan;
  studentCount: number;
  city: string;
  status: SchoolStatus;
  ownerId: string;
  createdAtMs: number;
  updatedAtMs: number;
}

export interface StudentRecord {
  id: string;
  nisn: string;
  fullName: string;
  schoolId: string;
  schoolName: string;
  grade: string;
  sppStatus: SppStatus;
  sppAmount: number;
  ownerId: string;
  createdAtMs: number;
  updatedAtMs: number;
}

export interface DemoRequestRecord {
  id: string;
  schoolName: string;
  picName: string;
  role: string;
  email: string;
  phone: string;
  studentCount: string;
  selectedPlan: string;
  referenceCode: string;
  status: DemoRequestStatus;
  ownerId: string;
  createdAtMs: number;
  updatedAtMs: number;
}

export interface SchoolInput {
  name: string;
  npsn: string;
  level: SchoolLevel;
  plan: SchoolPlan;
  studentCount: number;
  city: string;
  status: SchoolStatus;
}

export interface StudentInput {
  nisn: string;
  fullName: string;
  schoolId: string;
  schoolName: string;
  grade: string;
  sppStatus: SppStatus;
  sppAmount: number;
}

export interface DemoAdminInput {
  schoolName: string;
  picName: string;
  role: string;
  email: string;
  phone: string;
  studentCount: string;
  selectedPlan: string;
  status: DemoRequestStatus;
}

export interface AdminSummary {
  totalSchools: number;
  activeSchools: number;
  totalStudentsCount: number;
  totalTrackedStudents: number;
  paidSppCount: number;
  pendingSppCount: number;
  overdueSppCount: number;
  newDemoCount: number;
}

export function validateSchoolInput(input: SchoolInput): Record<string, string> {
  const errors: Record<string, string> = {};
  if (!input.name.trim() || input.name.trim().length < 3) {
    errors.name = 'Nama sekolah minimal 3 karakter.';
  }
  if (!input.npsn.trim() || !/^[a-zA-Z0-9-]+$/.test(input.npsn.trim()) || input.npsn.trim().length < 4) {
    errors.npsn = 'NPSN wajib 4–20 karakter alfanumerik.';
  }
  if (!Number.isFinite(input.studentCount) || input.studentCount < 1 || input.studentCount > 50000) {
    errors.studentCount = 'Jumlah siswa harus antara 1 hingga 50.000.';
  }
  if (!input.city.trim() || input.city.trim().length < 2) {
    errors.city = 'Nama kota/kabupaten wajib diisi.';
  }
  return errors;
}

export function validateStudentInput(input: StudentInput): Record<string, string> {
  const errors: Record<string, string> = {};
  if (!input.nisn.trim() || !/^[a-zA-Z0-9-]+$/.test(input.nisn.trim()) || input.nisn.trim().length < 4) {
    errors.nisn = 'NISN wajib 4–24 karakter alfanumerik.';
  }
  if (!input.fullName.trim() || input.fullName.trim().length < 2) {
    errors.fullName = 'Nama lengkap siswa minimal 2 karakter.';
  }
  if (!input.schoolId.trim()) {
    errors.schoolId = 'Pilih sekolah induk terlebih dahulu.';
  }
  if (!input.grade.trim()) {
    errors.grade = 'Kelas/rombel wajib diisi.';
  }
  if (!Number.isFinite(input.sppAmount) || input.sppAmount < 0 || input.sppAmount > 100000000) {
    errors.sppAmount = 'Nominal SPP harus bernilai 0 atau lebih.';
  }
  return errors;
}

export function validateDemoAdminInput(input: DemoAdminInput): Record<string, string> {
  const errors: Record<string, string> = {};
  if (!input.schoolName.trim() || input.schoolName.trim().length < 3) {
    errors.schoolName = 'Nama sekolah minimal 3 karakter.';
  }
  if (!input.picName.trim() || input.picName.trim().length < 2) {
    errors.picName = 'Nama PIC wajib diisi.';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email.trim())) {
    errors.email = 'Format email tidak valid.';
  }
  const digits = input.phone.replace(/\D/g, '');
  if (digits.length < 8 || digits.length > 16) {
    errors.phone = 'Nomor telepon wajib 8–16 digit.';
  }
  return errors;
}

export function filterSchools(
  schools: SchoolRecord[],
  query: string,
  statusFilter: SchoolStatus | 'Semua'
): SchoolRecord[] {
  const q = query.trim().toLowerCase();
  return schools.filter((item) => {
    const matchesStatus = statusFilter === 'Semua' || item.status === statusFilter;
    const matchesQuery =
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.npsn.toLowerCase().includes(q) ||
      item.city.toLowerCase().includes(q);
    return matchesStatus && matchesQuery;
  });
}

export function filterStudents(
  students: StudentRecord[],
  query: string,
  sppFilter: SppStatus | 'Semua'
): StudentRecord[] {
  const q = query.trim().toLowerCase();
  return students.filter((item) => {
    const matchesStatus = sppFilter === 'Semua' || item.sppStatus === sppFilter;
    const matchesQuery =
      !q ||
      item.fullName.toLowerCase().includes(q) ||
      item.nisn.toLowerCase().includes(q) ||
      item.schoolName.toLowerCase().includes(q) ||
      item.grade.toLowerCase().includes(q);
    return matchesStatus && matchesQuery;
  });
}

export function filterDemoRequests(
  requests: DemoRequestRecord[],
  query: string,
  statusFilter: DemoRequestStatus | 'Semua'
): DemoRequestRecord[] {
  const q = query.trim().toLowerCase();
  return requests.filter((item) => {
    const matchesStatus = statusFilter === 'Semua' || item.status === statusFilter;
    const matchesQuery =
      !q ||
      item.schoolName.toLowerCase().includes(q) ||
      item.picName.toLowerCase().includes(q) ||
      item.referenceCode.toLowerCase().includes(q) ||
      item.email.toLowerCase().includes(q);
    return matchesStatus && matchesQuery;
  });
}

export function computeAdminSummary(
  schools: SchoolRecord[],
  students: StudentRecord[],
  demoRequests: DemoRequestRecord[]
): AdminSummary {
  return {
    totalSchools: schools.length,
    activeSchools: schools.filter((s) => s.status === 'Aktif').length,
    totalStudentsCount: schools.reduce((acc, s) => acc + s.studentCount, 0),
    totalTrackedStudents: students.length,
    paidSppCount: students.filter((st) => st.sppStatus === 'Lunas').length,
    pendingSppCount: students.filter((st) => st.sppStatus === 'Menunggu').length,
    overdueSppCount: students.filter((st) => st.sppStatus === 'Menunggak').length,
    newDemoCount: demoRequests.filter((d) => d.status === 'Baru').length,
  };
}
