import { Plus, Minus, ShoppingBag, Trash2 } from 'lucide-react';
import type { CartItem } from '../types';
import { EquipmentPhoto } from './EquipmentPhoto';
import { Dialog } from './Dialog';

interface ItemsProps {
  items: CartItem[];
  onChange: (items: CartItem[]) => void;
}

export function CartItems({ items, onChange }: ItemsProps) {
  return <ul className="items">{items.map(row => {
    const { equipment, quantity } = row;
    function update(value: number) {
      onChange(items.map(item => item === row ? { ...item, quantity: value } : item));
    }
    return <li key={equipment.id}>
      <EquipmentPhoto item={equipment} />
      <div>
        <h3>{equipment.name}</h3>
        <div className="quantity">
          <button type="button" className="icon" disabled={quantity <= 1} aria-label={'Kurangi ' + equipment.name} onClick={() => update(quantity - 1)}><Minus /></button>
          <span>{quantity}</span>
          <button type="button" className="icon" aria-label={'Tambah jumlah ' + equipment.name} onClick={() => update(quantity + 1)}><Plus /></button>
        </div>
      </div>
      <button type="button" className="icon remove" aria-label={'Hapus ' + equipment.name} onClick={() => onChange(items.filter(item => item !== row))}><Trash2 /></button>
    </li>;
  })}</ul>;
}

export function CartDrawer({ items, onChange, onClose, onProceed }: ItemsProps & {
  onClose: () => void;
  onProceed: () => void;
}) {
  return <Dialog title="Keranjang peminjaman" onClose={onClose}>
    <div className="scroll">
      {items.length ? <CartItems items={items} onChange={onChange} /> :
        <div className="empty"><ShoppingBag /><h3>Keranjang masih kosong</h3><p>Tambahkan alat dari katalog untuk mengajukan beberapa alat sekaligus.</p></div>}
    </div>
    <footer>
      {items.length ? <>
        <button className="secondary" onClick={() => onChange([])}>Kosongkan</button>
        <button className="primary" onClick={onProceed}>Isi formulir</button>
      </> : <button className="primary" onClick={onClose}>Pilih alat</button>}
    </footer>
  </Dialog>;
}
