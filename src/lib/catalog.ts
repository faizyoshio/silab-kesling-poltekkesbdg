import type { Equipment, EquipmentCategory, CartItem } from '../types';

const normalize = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, '');

export function findEquipment(catalog: Equipment[], category: EquipmentCategory, query: string, order: string) {
  const words = query.trim().split(/\s+/).map(normalize);
  const matches = catalog.filter(item => {
    if (category !== 'Semua' && category !== item.category) return false;
    const fields = [item.name, item.keywords ?? '', item.category, item.function_desc].map(normalize);
    return words.every(word => fields.some(field => field.includes(word)));
  });
  if (order === 'az' || order === 'za') {
    matches.sort((a, b) => a.name.localeCompare(b.name, 'id') * (order === 'az' ? 1 : -1));
  }
  return {
    results: matches.filter(item => !item.inquiryOnly),
    inquiries: matches.filter(item => item.inquiryOnly),
  };
}

// Use only IDs and quantities from old carts. Names and photos must follow the current catalog.
export function restoreCart(raw: string | null, catalog: Equipment[]): CartItem[] {
  if (!raw) return [];
  const saved: unknown = JSON.parse(raw);
  if (!Array.isArray(saved)) return [];
  const items = new Map<string, CartItem>();
  for (const row of saved) {
    const equipment = catalog.find(item => item.id === row?.equipment?.id);
    if (equipment && !equipment.inquiryOnly && Number.isSafeInteger(row.quantity) && row.quantity > 0) {
      items.set(equipment.id, { equipment, quantity: row.quantity });
    }
  }
  return [...items.values()];
}
