import { ExternalLink, ShoppingBag, MessageCircle } from 'lucide-react';
import type { Equipment } from '../types';
import { EquipmentPhoto } from './EquipmentPhoto';
import { Dialog } from './Dialog';

interface Props {
  item: Equipment;
  onClose: () => void;
  onBorrow: () => void;
  onAdd: () => void;
  inCart: boolean;
  inquiryLink: string;
}

export function EquipmentModal({ item, onClose, onBorrow, onAdd, inCart, inquiryLink }: Props) {
  return <Dialog title="Detail alat" onClose={onClose}>
    <div className="scroll stack">
      <EquipmentPhoto item={item} />
      <div>
        <span className="lab" data-lab={item.category}>{item.category}</span>
        <h2>{item.name}</h2>
        <p>{item.function_desc}</p>
      </div>
      {item.capacity_spec && <p>{item.capacity_spec}</p>}
      {item.sop_notes && <p>{item.sop_notes}</p>}
      <div className="notice">
        {item.image_url && !item.photo_verified && 'Foto hanya sebagai referensi. '}
        Konfirmasikan lokasi, spesifikasi, dan ketersediaan alat kepada pengelola lab (PLP).
        {item.photo_source && <a className="text-link" href={item.photo_source} target="_blank" rel="noreferrer">Sumber foto <ExternalLink /></a>}
      </div>
    </div>
    <footer>
      {item.inquiryOnly ? <a className="primary" href={inquiryLink} target="_blank" rel="noreferrer"><MessageCircle />Tanyakan ke PLP</a> : <>
        <button className="secondary" onClick={onAdd}><ShoppingBag />{inCart ? 'Lihat keranjang' : 'Tambah ke keranjang'}</button>
        <button className="primary" onClick={onBorrow}>Pinjam</button>
      </>}
    </footer>
  </Dialog>;
}
