import { LayoutGrid, FlaskConical, Atom, Microscope, Bug, Wrench, Dna, ChevronDown } from 'lucide-react';
import type { EquipmentCategory } from '../types';

const icons = {
  Semua: LayoutGrid,
  'Lab Kimia': FlaskConical,
  'Lab Fisika': Atom,
  'Lab Mikrobiologi': Microscope,
  'Lab Parasitologi': Dna,
  'Lab Vektor': Bug,
  Workshop: Wrench,
};
const categories = Object.keys(icons) as EquipmentCategory[];

export function CategoryFilter({ value, onChange }: {
  value: EquipmentCategory;
  onChange: (category: EquipmentCategory) => void;
}) {
  const Active = icons[value];
  return (
    <div className="categories" role="group" aria-label="Filter laboratorium">
      {categories.map(category => {
        const Icon = icons[category];
        return <button key={category} aria-pressed={category === value} onClick={() => onChange(category)}>
          <Icon />{category === 'Semua' ? 'Semua Lab' : category}
        </button>;
      })}
      <label className="select-control mobile-filter">
        <Active />
        <select aria-label="Pilih laboratorium" value={value} onChange={e => onChange(e.target.value as EquipmentCategory)}>
          {categories.map(category => <option key={category} value={category}>{category === 'Semua' ? 'Semua Lab' : category}</option>)}
        </select>
        <ChevronDown />
      </label>
    </div>
  );
}
