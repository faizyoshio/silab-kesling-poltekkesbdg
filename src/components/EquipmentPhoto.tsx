import { useState } from 'react';
import { ImageOff } from 'lucide-react';
import type { Equipment } from '../types';

export function EquipmentPhoto({ item }: { item: Equipment }) {
  const [failed, setFailed] = useState<string>();
  return <div className="photo">
    {item.image_url && item.image_url !== failed
      ? <img src={item.image_url} loading="lazy" alt={item.photo_verified ? item.name : 'Contoh ' + item.name}
          onError={() => setFailed(item.image_url)} />
      : <span><ImageOff />Foto belum tersedia</span>}
  </div>;
}
