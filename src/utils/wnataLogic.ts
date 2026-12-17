import { ModuleCategory, PlatformModule } from '../data/wnataData';

export type BillingCycle = 'monthly' | 'annual';

export interface DemoFormInput {
  schoolName: string;
  picName: string;
  role: string;
  email: string;
  phone: string;
  studentCount: string;
  selectedPlan: string;
}

export interface DemoFormErrors {
  schoolName?: string;
  picName?: string;
  email?: string;
  phone?: string;
}

export function filterModulesByCategory(
  modules: PlatformModule[],
  category: ModuleCategory
): PlatformModule[] {
  if (category === 'all') {
    return modules;
  }
  return modules.filter((item) => item.category === category);
}

export function calculateTierPrice(
  monthlyPrice: number | null,
  billingCycle: BillingCycle
): number | null {
  if (monthlyPrice === null) {
    return null;
  }
  if (billingCycle === 'annual') {
    // 20% discount for annual school subscription
    return Math.round(monthlyPrice * 0.8);
  }
  return monthlyPrice;
}

export function calculateAnnualSavings(monthlyPrice: number | null): number {
  if (monthlyPrice === null) {
    return 0;
  }
  return Math.round(monthlyPrice * 0.2 * 12);
}

export function formatRupiah(amount: number | null): string {
  if (amount === null) {
    return 'Custom';
  }
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function validateDemoForm(input: DemoFormInput): DemoFormErrors {
  const errors: DemoFormErrors = {};

  if (!input.schoolName.trim() || input.schoolName.trim().length < 3) {
    errors.schoolName = 'Nama sekolah atau yayasan minimal 3 karakter.';
  }

  if (!input.picName.trim() || input.picName.trim().length < 2) {
    errors.picName = 'Nama penanggung jawab wajib diisi.';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!input.email.trim() || !emailPattern.test(input.email.trim())) {
    errors.email = 'Masukkan alamat email resmi yang valid.';
  }

  const cleanDigits = input.phone.replace(/\D/g, '');
  if (cleanDigits.length < 9 || cleanDigits.length > 15) {
    errors.phone = 'Masukkan nomor WhatsApp/telepon aktif (9–15 digit).';
  }

  return errors;
}

export function generateDemoReference(schoolName: string, timestamp: number = Date.now()): string {
  const prefix = schoolName
    .replace(/[^a-zA-Z0-9]/g, '')
    .toUpperCase()
    .slice(0, 4)
    .padEnd(4, 'W');
  const code = String(timestamp).slice(-5);
  return `WN-${prefix}-${code}`;
}

export function wrapCarouselIndex(currentIndex: number, delta: number, total: number): number {
  if (total <= 0) {
    return 0;
  }
  return ((currentIndex + delta) % total + total) % total;
}
