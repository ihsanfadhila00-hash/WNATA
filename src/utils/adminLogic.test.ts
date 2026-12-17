import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeAdminSummary,
  DemoRequestRecord,
  filterDemoRequests,
  filterSchools,
  filterStudents,
  SchoolRecord,
  StudentRecord,
  validateDemoAdminInput,
  validateSchoolInput,
  validateStudentInput,
} from './adminLogic';

const MOCK_SCHOOLS: SchoolRecord[] = [
  {
    id: 'sch-1',
    name: 'SMA Negeri Harapan Nusantara',
    npsn: '20533001',
    level: 'SMA',
    plan: 'Growth Terpadu',
    studentCount: 920,
    city: 'Malang',
    status: 'Aktif',
    ownerId: 'admin',
    createdAtMs: 1000,
    updatedAtMs: 1000,
  },
  {
    id: 'sch-2',
    name: 'SMK Teknologi Mandiri',
    npsn: '20533002',
    level: 'SMK',
    plan: 'Enterprise Yayasan',
    studentCount: 1240,
    city: 'Surabaya',
    status: 'Uji Coba',
    ownerId: 'admin',
    createdAtMs: 2000,
    updatedAtMs: 2000,
  },
];

const MOCK_STUDENTS: StudentRecord[] = [
  {
    id: 'stu-1',
    nisn: '0084123456',
    fullName: 'Raka Pratama',
    schoolId: 'sch-1',
    schoolName: 'SMA Negeri Harapan Nusantara',
    grade: 'XII IPA 1',
    sppStatus: 'Lunas',
    sppAmount: 450000,
    ownerId: 'admin',
    createdAtMs: 1000,
    updatedAtMs: 1000,
  },
  {
    id: 'stu-2',
    nisn: '0084123499',
    fullName: 'Nadia Safitri',
    schoolId: 'sch-2',
    schoolName: 'SMK Teknologi Mandiri',
    grade: 'XI RPL 2',
    sppStatus: 'Menunggak',
    sppAmount: 550000,
    ownerId: 'admin',
    createdAtMs: 2000,
    updatedAtMs: 2000,
  },
];

const MOCK_DEMOS: DemoRequestRecord[] = [
  {
    id: 'dem-1',
    schoolName: 'SMP Al-Falah Terpadu',
    picName: 'Ahmad Fauzi',
    role: 'Kepala Sekolah',
    email: 'kepsek@alfalah.sch.id',
    phone: '081234567890',
    studentCount: '300-1000',
    selectedPlan: 'Growth Terpadu',
    referenceCode: 'WN-SMPA-11022',
    status: 'Baru',
    ownerId: 'public',
    createdAtMs: 1000,
    updatedAtMs: 1000,
  },
];

test('validateSchoolInput detects invalid fields and accepts valid data', () => {
  const invalid = validateSchoolInput({
    name: 'SD',
    npsn: '!!',
    level: 'SD',
    plan: 'Starter Sekolah',
    studentCount: 0,
    city: 'A',
    status: 'Aktif',
  });
  assert.ok(invalid.name);
  assert.ok(invalid.npsn);
  assert.ok(invalid.studentCount);
  assert.ok(invalid.city);

  const valid = validateSchoolInput({
    name: 'SMA Negeri 1 Malang',
    npsn: '20533654',
    level: 'SMA',
    plan: 'Growth Terpadu',
    studentCount: 850,
    city: 'Malang',
    status: 'Aktif',
  });
  assert.deepEqual(valid, {});
});

test('validateStudentInput and validateDemoAdminInput validate correctly', () => {
  const stuErr = validateStudentInput({
    nisn: '12',
    fullName: 'A',
    schoolId: '',
    schoolName: '',
    grade: '',
    sppStatus: 'Lunas',
    sppAmount: -100,
  });
  assert.ok(stuErr.nisn);
  assert.ok(stuErr.fullName);
  assert.ok(stuErr.schoolId);
  assert.ok(stuErr.grade);
  assert.ok(stuErr.sppAmount);

  const demoErr = validateDemoAdminInput({
    schoolName: 'SM',
    picName: '',
    role: 'Guru',
    email: 'bad',
    phone: '123',
    studentCount: '< 300',
    selectedPlan: 'Starter Sekolah',
    status: 'Baru',
  });
  assert.ok(demoErr.schoolName);
  assert.ok(demoErr.picName);
  assert.ok(demoErr.email);
  assert.ok(demoErr.phone);
});

test('filterSchools, filterStudents, and filterDemoRequests filter accurately', () => {
  assert.equal(filterSchools(MOCK_SCHOOLS, 'malang', 'Semua').length, 1);
  assert.equal(filterSchools(MOCK_SCHOOLS, '', 'Uji Coba').length, 1);

  assert.equal(filterStudents(MOCK_STUDENTS, 'raka', 'Semua').length, 1);
  assert.equal(filterStudents(MOCK_STUDENTS, '', 'Menunggak').length, 1);

  assert.equal(filterDemoRequests(MOCK_DEMOS, 'WN-SMPA', 'Baru').length, 1);
  assert.equal(filterDemoRequests(MOCK_DEMOS, '', 'Selesai').length, 0);
});

test('computeAdminSummary aggregates school, student, and demo KPIs accurately', () => {
  const summary = computeAdminSummary(MOCK_SCHOOLS, MOCK_STUDENTS, MOCK_DEMOS);
  assert.equal(summary.totalSchools, 2);
  assert.equal(summary.activeSchools, 1);
  assert.equal(summary.totalStudentsCount, 2160);
  assert.equal(summary.paidSppCount, 1);
  assert.equal(summary.overdueSppCount, 1);
  assert.equal(summary.newDemoCount, 1);
});
