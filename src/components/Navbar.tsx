import { History, Menu, ShoppingBag } from 'lucide-react';
import type { LabSettings } from '../types';

interface Props {
  settings: LabSettings;
  cartCount: number;
  menuOpen: boolean;
  onOpen: (panel: 'guide' | 'team' | 'history' | 'cart' | 'menu') => void;
}

export function Navbar({ settings, cartCount, menuOpen, onOpen }: Props) {
  return (
    <header className="topbar">
      <div className="wrap nav-inner">
        <a className="brand" href="#awal">
          <img src={settings.logo_url} alt={settings.campus_name} />
          <span>SILAB <b>Kesling</b></span>
        </a>
        <nav aria-label="Menu utama">
          <a className="current" aria-current="page" href="#katalog">Katalog Alat</a>
          <button onClick={() => onOpen('guide')}>Cara Peminjaman</button>
          <button onClick={() => onOpen('team')}>Tim Lab</button>
        </nav>
        <div className="actions">
          <button className="icon history" title="Riwayat peminjaman" aria-label="Riwayat peminjaman" onClick={() => onOpen('history')}><History /></button>
          <button className="primary bag" aria-label={`Keranjang, ${cartCount} unit`} onClick={() => onOpen('cart')}>
            <ShoppingBag /><span>Keranjang</span><strong>{cartCount > 99 ? '99+' : cartCount}</strong>
          </button>
          <button className="icon menu" aria-label="Buka menu" aria-haspopup="dialog" aria-expanded={menuOpen} onClick={() => onOpen('menu')}><Menu /></button>
        </div>
      </div>
    </header>
  );
}
