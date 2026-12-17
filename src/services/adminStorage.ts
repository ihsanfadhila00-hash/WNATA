import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
  writeBatch,
} from 'firebase/firestore';
import { auth, db, handleFirestoreError, OperationType } from '../firebase';
import {
  DemoAdminInput,
  DemoRequestRecord,
  SchoolInput,
  SchoolRecord,
  StudentInput,
  StudentRecord,
} from '../utils/adminLogic';

const LS_KEYS = {
  schools: 'wnata_admin_schools_v1',
  students: 'wnata_admin_students_v1',
  demos: 'wnata_admin_demos_v1',
};

export const SEED_SCHOOLS: SchoolRecord[] = [
  {
    id: 'sch-sman-harapan',
    name: 'SMA Negeri Harapan Nusantara',
    npsn: '20533610',
    level: 'SMA',
    plan: 'Growth Terpadu',
    studentCount: 940,
    city: 'Malang',
    status: 'Aktif',
    ownerId: 'seed',
    createdAtMs: 1765800000000,
    updatedAtMs: 1765800000000,
  },
  {
    id: 'sch-smk-mandiri',
    name: 'SMK Teknologi Mandiri',
    npsn: '20533842',
    level: 'SMK',
    plan: 'Enterprise Yayasan',
    studentCount: 1240,
    city: 'Surabaya',
    status: 'Aktif',
    ownerId: 'seed',
    createdAtMs: 1765810000000,
    updatedAtMs: 1765810000000,
  },
  {
    id: 'sch-smp-alfalah',
    name: 'SMP Islam Al-Falah Terpadu',
    npsn: '20534015',
    level: 'SMP',
    plan: 'Starter Sekolah',
    studentCount: 280,
    city: 'Yogyakarta',
    status: 'Uji Coba',
    ownerId: 'seed',
    createdAtMs: 1765820000000,
    updatedAtMs: 1765820000000,
  },
];

export const SEED_STUDENTS: StudentRecord[] = [
  {
    id: 'stu-00841101',
    nisn: '00841101',
    fullName: 'Raka Pratama Putra',
    schoolId: 'sch-sman-harapan',
    schoolName: 'SMA Negeri Harapan Nusantara',
    grade: 'XII IPA 1',
    sppStatus: 'Lunas',
    sppAmount: 450000,
    ownerId: 'seed',
    createdAtMs: 1765800000000,
    updatedAtMs: 1765800000000,
  },
  {
    id: 'stu-00841102',
    nisn: '00841102',
    fullName: 'Nadia Safitri',
    schoolId: 'sch-smk-mandiri',
    schoolName: 'SMK Teknologi Mandiri',
    grade: 'XI RPL 2',
    sppStatus: 'Menunggu',
    sppAmount: 550000,
    ownerId: 'seed',
    createdAtMs: 1765810000000,
    updatedAtMs: 1765810000000,
  },
  {
    id: 'stu-00841103',
    nisn: '00841103',
    fullName: 'Bagas Adi Wijaya',
    schoolId: 'sch-smp-alfalah',
    schoolName: 'SMP Islam Al-Falah Terpadu',
    grade: 'VIII B',
    sppStatus: 'Menunggak',
    sppAmount: 350000,
    ownerId: 'seed',
    createdAtMs: 1765820000000,
    updatedAtMs: 1765820000000,
  },
];

export const SEED_DEMOS: DemoRequestRecord[] = [
  {
    id: 'dem-cendekia-01',
    schoolName: 'Yayasan Pendidikan Cendekia',
    picName: 'Ir. Hendrawan Kusuma',
    role: 'Ketua / Pengurus Yayasan',
    email: 'sekretariat@cendekia.sch.id',
    phone: '081298765432',
    studentCount: '> 1000',
    selectedPlan: 'Enterprise Yayasan',
    referenceCode: 'WN-YAYA-48210',
    status: 'Dijadwalkan',
    ownerId: 'public',
    createdAtMs: 1765800000000,
    updatedAtMs: 1765800000000,
  },
  {
    id: 'dem-telkom-02',
    schoolName: 'SMK Telkom Digital Nusantara',
    picName: 'Siti Rahmawati, M.T.',
    role: 'Wakil Kepala / Kurikulum',
    email: 'kurikulum@smktelkom-id.sch.id',
    phone: '081355443322',
    studentCount: '300-1000',
    selectedPlan: 'Growth Terpadu',
    referenceCode: 'WN-SMKT-77901',
    status: 'Baru',
    ownerId: 'public',
    createdAtMs: 1765830000000,
    updatedAtMs: 1765830000000,
  },
];

function tsToMs(value: unknown): number {
  if (value instanceof Timestamp) {
    return value.toMillis();
  }
  if (typeof value === 'number') {
    return value;
  }
  return Date.now();
}

function makeDocId(prefix: string): string {
  const rand = Math.random().toString(36).slice(2, 7);
  return `${prefix}-${Date.now()}-${rand}`;
}

function readLocal<T>(key: string, fallback: T[]): T[] {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) {
      localStorage.setItem(key, JSON.stringify(fallback));
      return [...fallback];
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [...fallback];
  } catch {
    return [...fallback];
  }
}

function writeLocal<T>(key: string, items: T[]): void {
  try {
    localStorage.setItem(key, JSON.stringify(items));
  } catch {
    // ignore quota issues in private mode
  }
}

export type StorageBackendMode = 'firestore' | 'local';

// ---------- SCHOOLS CRUD ----------
export async function listSchools(mode: StorageBackendMode): Promise<SchoolRecord[]> {
  if (mode === 'local') {
    return readLocal<SchoolRecord>(LS_KEYS.schools, SEED_SCHOOLS);
  }
  const path = 'schools';
  try {
    const q = query(collection(db, path), orderBy('updatedAt', 'desc'), limit(100));
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        name: String(data.name ?? ''),
        npsn: String(data.npsn ?? ''),
        level: data.level,
        plan: data.plan,
        studentCount: Number(data.studentCount ?? 0),
        city: String(data.city ?? ''),
        status: data.status,
        ownerId: String(data.ownerId ?? ''),
        createdAtMs: tsToMs(data.createdAt),
        updatedAtMs: tsToMs(data.updatedAt),
      } as SchoolRecord;
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function createSchool(
  mode: StorageBackendMode,
  input: SchoolInput
): Promise<SchoolRecord> {
  const id = makeDocId('sch');
  const now = Date.now();
  if (mode === 'local') {
    const current = readLocal<SchoolRecord>(LS_KEYS.schools, SEED_SCHOOLS);
    const created: SchoolRecord = {
      id,
      ...input,
      ownerId: 'local-admin',
      createdAtMs: now,
      updatedAtMs: now,
    };
    writeLocal(LS_KEYS.schools, [created, ...current]);
    return created;
  }
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error('Autentikasi admin diperlukan.');
  const path = `schools/${id}`;
  try {
    await setDoc(doc(db, 'schools', id), {
      ...input,
      ownerId: uid,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return {
      id,
      ...input,
      ownerId: uid,
      createdAtMs: now,
      updatedAtMs: now,
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function updateSchool(
  mode: StorageBackendMode,
  id: string,
  input: SchoolInput
): Promise<void> {
  if (mode === 'local') {
    const current = readLocal<SchoolRecord>(LS_KEYS.schools, SEED_SCHOOLS);
    const next = current.map((item) =>
      item.id === id ? { ...item, ...input, updatedAtMs: Date.now() } : item
    );
    writeLocal(LS_KEYS.schools, next);
    return;
  }
  const path = `schools/${id}`;
  try {
    await updateDoc(doc(db, 'schools', id), {
      name: input.name,
      npsn: input.npsn,
      level: input.level,
      plan: input.plan,
      studentCount: input.studentCount,
      city: input.city,
      status: input.status,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function removeSchool(mode: StorageBackendMode, id: string): Promise<void> {
  if (mode === 'local') {
    const current = readLocal<SchoolRecord>(LS_KEYS.schools, SEED_SCHOOLS);
    writeLocal(
      LS_KEYS.schools,
      current.filter((item) => item.id !== id)
    );
    return;
  }
  const path = `schools/${id}`;
  try {
    await deleteDoc(doc(db, 'schools', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

// ---------- STUDENTS CRUD ----------
export async function listStudents(mode: StorageBackendMode): Promise<StudentRecord[]> {
  if (mode === 'local') {
    return readLocal<StudentRecord>(LS_KEYS.students, SEED_STUDENTS);
  }
  const path = 'students';
  try {
    const q = query(collection(db, path), orderBy('updatedAt', 'desc'), limit(100));
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        nisn: String(data.nisn ?? ''),
        fullName: String(data.fullName ?? ''),
        schoolId: String(data.schoolId ?? ''),
        schoolName: String(data.schoolName ?? ''),
        grade: String(data.grade ?? ''),
        sppStatus: data.sppStatus,
        sppAmount: Number(data.sppAmount ?? 0),
        ownerId: String(data.ownerId ?? ''),
        createdAtMs: tsToMs(data.createdAt),
        updatedAtMs: tsToMs(data.updatedAt),
      } as StudentRecord;
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function createStudent(
  mode: StorageBackendMode,
  input: StudentInput
): Promise<StudentRecord> {
  const id = makeDocId('stu');
  const now = Date.now();
  if (mode === 'local') {
    const current = readLocal<StudentRecord>(LS_KEYS.students, SEED_STUDENTS);
    const created: StudentRecord = {
      id,
      ...input,
      ownerId: 'local-admin',
      createdAtMs: now,
      updatedAtMs: now,
    };
    writeLocal(LS_KEYS.students, [created, ...current]);
    return created;
  }
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error('Autentikasi admin diperlukan.');
  const path = `students/${id}`;
  try {
    await setDoc(doc(db, 'students', id), {
      ...input,
      ownerId: uid,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return {
      id,
      ...input,
      ownerId: uid,
      createdAtMs: now,
      updatedAtMs: now,
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function updateStudent(
  mode: StorageBackendMode,
  id: string,
  input: StudentInput
): Promise<void> {
  if (mode === 'local') {
    const current = readLocal<StudentRecord>(LS_KEYS.students, SEED_STUDENTS);
    const next = current.map((item) =>
      item.id === id ? { ...item, ...input, updatedAtMs: Date.now() } : item
    );
    writeLocal(LS_KEYS.students, next);
    return;
  }
  const path = `students/${id}`;
  try {
    await updateDoc(doc(db, 'students', id), {
      nisn: input.nisn,
      fullName: input.fullName,
      schoolId: input.schoolId,
      schoolName: input.schoolName,
      grade: input.grade,
      sppStatus: input.sppStatus,
      sppAmount: input.sppAmount,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function removeStudent(mode: StorageBackendMode, id: string): Promise<void> {
  if (mode === 'local') {
    const current = readLocal<StudentRecord>(LS_KEYS.students, SEED_STUDENTS);
    writeLocal(
      LS_KEYS.students,
      current.filter((item) => item.id !== id)
    );
    return;
  }
  const path = `students/${id}`;
  try {
    await deleteDoc(doc(db, 'students', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

// ---------- DEMO REQUESTS CRUD ----------
export async function listDemoRequests(mode: StorageBackendMode): Promise<DemoRequestRecord[]> {
  if (mode === 'local') {
    return readLocal<DemoRequestRecord>(LS_KEYS.demos, SEED_DEMOS);
  }
  const path = 'demoRequests';
  try {
    const q = query(collection(db, path), orderBy('updatedAt', 'desc'), limit(100));
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        schoolName: String(data.schoolName ?? ''),
        picName: String(data.picName ?? ''),
        role: String(data.role ?? ''),
        email: String(data.email ?? ''),
        phone: String(data.phone ?? ''),
        studentCount: String(data.studentCount ?? ''),
        selectedPlan: String(data.selectedPlan ?? ''),
        referenceCode: String(data.referenceCode ?? ''),
        status: data.status,
        ownerId: String(data.ownerId ?? ''),
        createdAtMs: tsToMs(data.createdAt),
        updatedAtMs: tsToMs(data.updatedAt),
      } as DemoRequestRecord;
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function createDemoRequest(
  mode: StorageBackendMode,
  input: DemoAdminInput & { referenceCode: string }
): Promise<DemoRequestRecord> {
  const id = makeDocId('dem');
  const now = Date.now();
  if (mode === 'local') {
    const current = readLocal<DemoRequestRecord>(LS_KEYS.demos, SEED_DEMOS);
    const created: DemoRequestRecord = {
      id,
      ...input,
      ownerId: 'local-admin',
      createdAtMs: now,
      updatedAtMs: now,
    };
    writeLocal(LS_KEYS.demos, [created, ...current]);
    return created;
  }
  const uid = auth.currentUser?.uid ?? 'public';
  const path = `demoRequests/${id}`;
  try {
    await setDoc(doc(db, 'demoRequests', id), {
      ...input,
      ownerId: uid,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return {
      id,
      ...input,
      ownerId: uid,
      createdAtMs: now,
      updatedAtMs: now,
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

/**
 * Saves public landing page demo requests to local admin storage (so Admin Demo view always reflects it)
 * AND pushes to Firestore /demoRequests when reachable.
 */
export async function submitPublicDemoRequest(
  input: Omit<DemoAdminInput, 'status'> & { referenceCode: string }
): Promise<void> {
  const id = makeDocId('dem');
  const now = Date.now();
  const current = readLocal<DemoRequestRecord>(LS_KEYS.demos, SEED_DEMOS);
  const localRecord: DemoRequestRecord = {
    id,
    ...input,
    status: 'Baru',
    ownerId: auth.currentUser?.uid ?? 'public',
    createdAtMs: now,
    updatedAtMs: now,
  };
  writeLocal(LS_KEYS.demos, [localRecord, ...current]);

  try {
    const ownerId =
      auth.currentUser && auth.currentUser.emailVerified ? auth.currentUser.uid : 'public';
    await setDoc(doc(db, 'demoRequests', id), {
      ...input,
      status: 'Baru',
      ownerId,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } catch {
    // Public submission still succeeds cleanly if offline or auth state differs
  }
}

export async function updateDemoRequest(
  mode: StorageBackendMode,
  id: string,
  input: DemoAdminInput
): Promise<void> {
  if (mode === 'local') {
    const current = readLocal<DemoRequestRecord>(LS_KEYS.demos, SEED_DEMOS);
    const next = current.map((item) =>
      item.id === id ? { ...item, ...input, updatedAtMs: Date.now() } : item
    );
    writeLocal(LS_KEYS.demos, next);
    return;
  }
  const path = `demoRequests/${id}`;
  try {
    await updateDoc(doc(db, 'demoRequests', id), {
      schoolName: input.schoolName,
      picName: input.picName,
      role: input.role,
      email: input.email,
      phone: input.phone,
      studentCount: input.studentCount,
      selectedPlan: input.selectedPlan,
      status: input.status,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function removeDemoRequest(mode: StorageBackendMode, id: string): Promise<void> {
  if (mode === 'local') {
    const current = readLocal<DemoRequestRecord>(LS_KEYS.demos, SEED_DEMOS);
    writeLocal(
      LS_KEYS.demos,
      current.filter((item) => item.id !== id)
    );
    return;
  }
  const path = `demoRequests/${id}`;
  try {
    await deleteDoc(doc(db, 'demoRequests', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

/**
 * Explicit user-triggered sample seeding for Firestore (<= 8 docs, atomic batch).
 */
export async function seedSampleFirestoreData(): Promise<void> {
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error('Autentikasi admin diperlukan.');
  const batch = writeBatch(db);

  for (const s of SEED_SCHOOLS) {
    batch.set(doc(db, 'schools', s.id), {
      name: s.name,
      npsn: s.npsn,
      level: s.level,
      plan: s.plan,
      studentCount: s.studentCount,
      city: s.city,
      status: s.status,
      ownerId: uid,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  }

  for (const st of SEED_STUDENTS) {
    batch.set(doc(db, 'students', st.id), {
      nisn: st.nisn,
      fullName: st.fullName,
      schoolId: st.schoolId,
      schoolName: st.schoolName,
      grade: st.grade,
      sppStatus: st.sppStatus,
      sppAmount: st.sppAmount,
      ownerId: uid,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  }

  try {
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'schools/students batch seed');
  }
}
