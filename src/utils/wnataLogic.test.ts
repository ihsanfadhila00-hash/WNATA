import test from 'node:test';
import assert from 'node:assert/strict';
import { PLATFORM_MODULES } from '../data/wnataData';
import {
  calculateAnnualSavings,
  calculateTierPrice,
  filterModulesByCategory,
  formatRupiah,
  generateDemoReference,
  validateDemoForm,
  wrapCarouselIndex,
} from './wnataLogic';

test('filterModulesByCategory returns all modules when category is all', () => {
  const result = filterModulesByCategory(PLATFORM_MODULES, 'all');
  assert.equal(result.length, PLATFORM_MODULES.length);
});

test('filterModulesByCategory filters strictly by academic, finance, and mobile', () => {
  const academic = filterModulesByCategory(PLATFORM_MODULES, 'academic');
  const finance = filterModulesByCategory(PLATFORM_MODULES, 'finance');
  const mobile = filterModulesByCategory(PLATFORM_MODULES, 'mobile');

  assert.equal(academic.length, 2);
  assert.ok(academic.every((m) => m.category === 'academic'));
  assert.equal(finance.length, 1);
  assert.equal(finance[0].id, 'finance-ppdb');
  assert.equal(mobile.length, 1);
  assert.equal(mobile[0].id, 'mobile-suite');
});

test('calculateTierPrice applies 20% annual discount and preserves null for Enterprise', () => {
  assert.equal(calculateTierPrice(2450000, 'monthly'), 2450000);
  assert.equal(calculateTierPrice(2450000, 'annual'), 1960000);
  assert.equal(calculateTierPrice(null, 'annual'), null);
  assert.equal(calculateAnnualSavings(2450000), 5880000);
  assert.equal(calculateAnnualSavings(null), 0);
});

test('formatRupiah formats Indonesian currency or returns Custom for null', () => {
  assert.equal(formatRupiah(null), 'Custom');
  const formatted = formatRupiah(1960000);
  assert.ok(formatted.includes('Rp'));
  assert.ok(formatted.includes('1.960.000'));
});

test('validateDemoForm rejects empty/invalid inputs and accepts valid school submission', () => {
  const invalidErrors = validateDemoForm({
    schoolName: 'SM',
    picName: '',
    role: 'Kepala Sekolah',
    email: 'bukan-email',
    phone: '123',
    studentCount: '300-1000',
    selectedPlan: 'Growth Terpadu',
  });

  assert.ok(invalidErrors.schoolName);
  assert.ok(invalidErrors.picName);
  assert.ok(invalidErrors.email);
  assert.ok(invalidErrors.phone);

  const validErrors = validateDemoForm({
    schoolName: 'SMA Negeri 1 Nusantara',
    picName: 'Ahmad Fauzi',
    role: 'Kepala Sekolah',
    email: 'kepsek@sman1nusantara.sch.id',
    phone: '081234567890',
    studentCount: '300-1000',
    selectedPlan: 'Growth Terpadu',
  });

  assert.deepEqual(validErrors, {});
});

test('generateDemoReference creates deterministic formatted reference code', () => {
  assert.equal(generateDemoReference('SMA Nusantara', 1797490312345), 'WN-SMAN-12345');
  assert.equal(generateDemoReference('SD', 1797490399999), 'WN-SDWW-99999');
});

test('wrapCarouselIndex wraps cleanly in both directions', () => {
  assert.equal(wrapCarouselIndex(0, -1, 3), 2);
  assert.equal(wrapCarouselIndex(2, 1, 3), 0);
  assert.equal(wrapCarouselIndex(1, 1, 3), 2);
});
