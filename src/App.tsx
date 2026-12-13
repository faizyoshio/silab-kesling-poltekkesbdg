import { useEffect, useState } from 'react';
import { ArrowDownUp, ArrowRight, CheckCircle2, ChevronDown, Grid2X2, List, MessageCircle, SearchX } from 'lucide-react';
import type { Equipment, CartItem, EquipmentCategory } from './types';
import { defaultEquipmentList } from './data/mockEquipment';
import { getLabSettings } from './lib/storage';
import { findEquipment, restoreCart } from './lib/catalog';
import { sanitizePhoneNumber } from './lib/whatsapp';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { CategoryFilter } from './components/CategoryFilter';
import { EquipmentCard } from './components/EquipmentCard';
import { EquipmentModal } from './components/EquipmentModal';
import { BorrowModal } from './components/BorrowModal';
import { CartDrawer } from './components/CartDrawer';
import { AdminLogModal } from './components/AdminLogModal';
import { LabAssistantsModal } from './components/LabAssistantsModal';
import { Dialog } from './components/Dialog';

type Panel = 'menu' | 'team' | 'guide' | 'cart' | 'history' | 'borrow' | Equipment | null;
const settings = getLabSettings();
const pageSize = 12;
const cartKey = 'LAB_PINJAM_CART';

function inquiryLink(name: string, category: EquipmentCategory) {
  const topic = name.trim() ? 'alat “' + name.trim() + '”' : 'alat yang bisa dipinjam';
  const lab = category === 'Semua' ? 'laboratorium Kesling' : category;
  const text = `Selamat pagi/siang. Mohon informasi mengenai ${topic} untuk praktikum di ${lab}. Apakah tersedia dan bisa dipinjam? Terima kasih.`;
  return 'https://wa.me/' + sanitizePhoneNumber(settings.whatsapp_number) + '?text=' + encodeURIComponent(text);
}

export function App() {
  const [panel, setPanel] = useState<Panel>(null);
  const [category, setCategory] = useState<EquipmentCategory>('Semua');
  const [query, setQuery] = useState('');
  const [order, setOrder] = useState('default');
  const [list, setList] = useState(false);
  const [limit, setLimit] = useState(pageSize);
  const [toast, setToast] = useState('');
  const [cart, setCart] = useState<CartItem[]>(() => {
    try { return restoreCart(localStorage.getItem(cartKey), defaultEquipmentList); }
    catch { return []; }
  });
  // A direct request has its own quantity and must not mutate the saved cart.
  const [direct, setDirect] = useState<CartItem[] | null>(null);

  useEffect(() => {
    try { localStorage.setItem(cartKey, JSON.stringify(cart)); }
    catch { /* The cart is still available for this session. */ }
  }, [cart]);
  useEffect(() => {
    if (!toast) return;
    const timeout = setTimeout(() => setToast(''), 2800);
    return () => clearTimeout(timeout);
  }, [toast]);

  const { results, inquiries } = findEquipment(defaultEquipmentList, category, query, order);
  const count = cart.reduce((sum, row) => sum + row.quantity, 0);
  const inCart = (item: Equipment) => cart.some(row => row.equipment.id === item.id);
  const close = () => setPanel(null);
  function add(item: Equipment) {
    if (inCart(item)) return setPanel('cart');
    setCart([...cart, { equipment: item, quantity: 1 }]);
    setToast(item.name + ' ditambahkan ke keranjang');
    close();
  }
  function borrow(item?: Equipment) {
    setDirect(item ? [{ equipment: item, quantity: 1 }] : null);
    setPanel('borrow');
  }
  function filter(value: EquipmentCategory, search: string) {
    setLimit(pageSize);
    setCategory(value);
    setQuery(search);
  }
  const showQuestions = category === 'Workshop' || category === 'Lab Parasitologi' || !results.length;
  return (
    <div id="awal">
      <a className="skip" href="#katalog">Langsung ke daftar alat</a>
      <Navbar settings={settings} cartCount={count} menuOpen={panel === 'menu'} onOpen={setPanel} />
      <main>
        <Hero query={query} onChange={value => filter(category, value)} />
        <section id="katalog" tabIndex={-1} aria-label="Katalog alat">
          <div className="wrap catalog">
            <CategoryFilter value={category} onChange={value => filter(value, query)} />
            <div className="toolbar">
              <div className="heading">
                <h2>{query.trim() ? 'Hasil pencarian' : 'Daftar Alat'}</h2>
                <span aria-live="polite">{results.length ? results.length + ' alat' : inquiries.length ? inquiries.length + ' perlu dicek' : '0 alat'}</span>
              </div>
              <div className="actions">
                <label className="select-control sort">
                  <ArrowDownUp />
                  <select aria-label="Urutkan alat" value={order} onChange={e => { setOrder(e.target.value); setLimit(pageSize); }}>
                    <option value="default">Urutan awal</option>
                    <option value="az">Nama A–Z</option>
                    <option value="za">Nama Z–A</option>
                  </select>
                  <ChevronDown />
                </label>
                <div className="switch" role="group" aria-label="Tampilan katalog">
                  <button className="icon" aria-label="Tampilan kisi" aria-pressed={!list} onClick={() => setList(false)}><Grid2X2 /></button>
                  <button className="icon" aria-label="Tampilan daftar" aria-pressed={list} onClick={() => setList(true)}><List /></button>
                </div>
              </div>
            </div>
            <div className="context">
              <p>Daftar dan foto alat hanya sebagai referensi. Konfirmasikan ketersediaan dengan pengelola lab.</p>
              {showQuestions && <a className="text-link" href={inquiryLink(query, category)} target="_blank" rel="noreferrer"><MessageCircle />Tanyakan ke PLP</a>}
            </div>
            {results.length > 0 ? <div className={list ? 'cards rows' : 'cards'}>
              {results.slice(0, limit).map(item => <EquipmentCard key={item.id} item={item} inCart={inCart(item)}
                onViewDetail={() => setPanel(item)} onDirectBorrow={() => borrow(item)} onAddToCart={() => add(item)} />)}
            </div> : !inquiries.length && <div className="empty">
              <SearchX /><h3>Alat tidak ditemukan</h3>
              <p>Coba kata kunci lain atau pilih semua lab.</p>
              <button className="secondary" onClick={() => filter('Semua', '')}>Reset pencarian</button>
            </div>}
            {results.length > limit && <button className="secondary more" onClick={() => setLimit(limit + pageSize)}>
              Tampilkan lebih banyak <ChevronDown />
            </button>}
            {inquiries.length > 0 && <details className="inquiries" key={category + query} open={category !== 'Semua' || !!query.trim()}>
              <summary>Alat yang perlu dicek ke PLP ({inquiries.length})</summary>
              <p>Lokasi dan status peminjaman alat ini belum dipastikan. Pilih nama alat untuk menanyakannya ke pengelola.</p>
              {inquiries.map(item => <button key={item.id} onClick={() => setPanel(item)}>{item.name}<ArrowRight /></button>)}
            </details>}
          </div>
        </section>
      </main>
      <footer className="bottom"><div className="wrap">
        <div><strong>{settings.campus_name}</strong><p>{settings.department_name}</p></div>
        <button className="text-link" onClick={() => setPanel('team')}>Hubungi pengelola <ArrowRight /></button>
      </div></footer>
      {toast && <div className="toast" role="status"><CheckCircle2 />{toast}</div>}

      {panel === 'menu' && <Dialog title="Menu" onClose={close}>
        <nav className="scroll mobile-nav">
          <a href="#katalog" onClick={close}>Katalog Alat</a>
          <button onClick={() => setPanel('guide')}>Cara Peminjaman</button>
          <button onClick={() => setPanel('team')}>Tim Lab</button>
          <button onClick={() => setPanel('history')}>Riwayat peminjaman</button>
        </nav>
      </Dialog>}
      {panel === 'guide' && <Dialog title="Cara peminjaman" onClose={close}>
        <ol className="scroll stack steps">
          <li><h3>Pilih alat</h3><p>Tekan Pinjam untuk satu alat. Untuk beberapa alat, tekan tanda tambah di setiap kartu lalu buka keranjang.</p></li>
          <li><h3>Isi formulir</h3><p>Masukkan jumlah, identitas, keperluan, dan jadwal. Tulis ukuran atau spesifikasi yang dibutuhkan di catatan.</p></li>
          <li><h3>Kirim lewat WhatsApp</h3><p>Periksa draf dan kirim pesan ke PLP. Tunggu konfirmasi sebelum mengambil alat.</p></li>
        </ol>
        <footer><button className="primary" onClick={close}>Kembali ke katalog</button></footer>
      </Dialog>}
      {panel === 'history' && <AdminLogModal onClose={close} />}
      {panel === 'team' && <LabAssistantsModal settings={settings} onClose={close} />}
      {panel && typeof panel === 'object' && <EquipmentModal item={panel} onClose={close}
        inquiryLink={inquiryLink(panel.name, panel.category)} inCart={inCart(panel)} onAdd={() => add(panel)} onBorrow={() => borrow(panel)} />}
      {panel === 'cart' && <CartDrawer items={cart} onChange={setCart} onClose={close} onProceed={() => borrow()} />}
      {panel === 'borrow' && <BorrowModal items={direct ?? cart} settings={settings} onClose={close}
        onChange={items => {
          if (direct) setDirect(items);
          else setCart(items);
          if (!items.length) close();
        }}
        onSuccess={() => { close(); setToast('Draf siap. Kirim pesan dari WhatsApp untuk mengajukan peminjaman.'); }} />}
    </div>
  );
}

export default App;
