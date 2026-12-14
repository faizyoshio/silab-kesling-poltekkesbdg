import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { defaultEquipmentList as catalog, initialLabSettings } from '../src/data/mockEquipment.ts';
import { findEquipment, restoreCart } from '../src/lib/catalog.ts';
import { generateWhatsAppLink } from '../src/lib/whatsapp.ts';

test('Each item has a stable ID and local photo or an explicit inquiry route', () => {
  assert.equal(new Set(catalog.map(item => item.id)).size, catalog.length);
  for (const item of catalog) {
    if (!item.image_url) {
      assert.ok(item.inquiryOnly, item.name);
      continue;
    }
    assert.match(item.image_url, /^\/equipment\//);
    assert.ok(existsSync(new URL('../public' + item.image_url, import.meta.url)), item.name);
  }
});

test('Search accepts aliases and punctuation but respects lab filters', () => {
  const lookup = (category, query) => findEquipment(catalog, category, query, 'az');
  assert.equal(lookup('Lab Parasitologi', '  Centrifuge ').results[0].id, 'eq-45');
  assert.equal(lookup('Workshop', 'snei').results.length, 0);
  assert.equal(lookup('Workshop', 'centrifuge').results.length, 0);
  assert.equal(lookup('Workshop', 'saringan').results[0].id, 'eq-48');
  assert.equal(lookup('Lab Parasitologi', 'saringan').results.length, 0);
  assert.equal(catalog.length, 49);
  assert.ok(catalog.every(item => !['eq-50', 'eq-51', 'eq-52', 'eq-53', 'eq-54', 'eq-55'].includes(item.id)));
  const katz = lookup('Semua', 'Kato-Katz');
  assert.equal(katz.results.length, 0);
  assert.equal(katz.inquiries[0].id, 'eq-46');
  const all = lookup('Semua', '');
  assert.equal(all.results.length + all.inquiries.length, catalog.length);
  assert.ok(all.results.every(item => !item.inquiryOnly));
});

test('Restoring a cart refreshes stale details and excludes invalid or inquiry-only rows', () => {
  const raw = JSON.stringify([
    { equipment: { id: 'eq-1', name: 'Old name' }, quantity: 3 },
    { equipment: { id: 'eq-2' }, quantity: -1 },
    { equipment: { id: 'eq-47' }, quantity: 1 },
    { equipment: { id: 'missing' }, quantity: 1 },
  ]);
  assert.deepEqual(restoreCart(raw, catalog), [{equipment: catalog.find(item => item.id === 'eq-1'), quantity: 3}]);
});

test('WhatsApp draft uses the configured recipient, quantities and a single encoded message', () => {
  const form = {
    borrower_name: 'A & B', borrower_nim: '123', borrower_major: 'Sanitasi',
    purpose: 'Praktikum', borrow_date: '2027-01-02', return_date: '2027-01-03',
  };
  const settings = { ...initialLabSettings, admin_name: 'PLP', whatsapp_number: '081234567890' };
  const link = new URL(generateWhatsAppLink(form, [{ equipment: catalog[0], quantity: 2 }], settings));
  assert.equal(link.origin, 'https://wa.me');
  assert.equal(link.pathname, '/6281234567890');
  assert.equal(link.searchParams.size, 1);
  assert.match(link.searchParams.get('text'), /A & B/);
  assert.match(link.searchParams.get('text'), /2 unit/);
});
