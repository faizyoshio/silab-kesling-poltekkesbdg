import { ArrowUpRight, Check, Plus } from 'lucide-react';
import type { Equipment } from '../types';
import { EquipmentPhoto } from './EquipmentPhoto';

interface Props {
  item: Equipment;
  inCart: boolean;
  onViewDetail: () => void;
  onDirectBorrow: () => void;
  onAddToCart: () => void;
}

export function EquipmentCard({ item, inCart, onViewDetail, onDirectBorrow, onAddToCart }: Props) {
  return (
    <article className="card">
      <EquipmentPhoto item={item} />
      <div className="card-info">
        <span className="lab" data-lab={item.category}>{item.category}</span>
        <h3><button className="detail" onClick={onViewDetail}>{item.name}</button></h3>
        <p>{item.function_desc}</p>
      </div>
      <div className="card-actions">
        <button className="borrow" onClick={onDirectBorrow} aria-label={'Pinjam ' + item.name}>Pinjam <ArrowUpRight /></button>
        <button className="icon add" data-selected={inCart} onClick={onAddToCart}
          title={inCart ? 'Lihat keranjang' : 'Tambah ke keranjang'}
          aria-label={inCart ? 'Lihat keranjang' : 'Tambahkan ' + item.name + ' ke keranjang'}>
          {inCart ? <Check /> : <Plus />}
        </button>
      </div>
    </article>
  );
}
