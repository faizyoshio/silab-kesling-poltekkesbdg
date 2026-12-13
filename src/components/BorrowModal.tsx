import { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import type { CartItem, LabSettings, BorrowFormData } from '../types';
import { generateWhatsAppLink, formatWhatsAppMessageText, sanitizeText } from '../lib/whatsapp';
import { recordBorrowRequest } from '../lib/storage';
import { CartItems } from './CartDrawer';
import { Dialog } from './Dialog';

interface Props {
  items: CartItem[];
  onChange: (items: CartItem[]) => void;
  settings: LabSettings;
  onClose: () => void;
  onSuccess: () => void;
}

function localDate(offset: number) {
  const date = new Date();
  date.setDate(date.getDate() + offset);
  return [date.getFullYear(), String(date.getMonth() + 1).padStart(2, '0'), String(date.getDate()).padStart(2, '0')].join('-');
}

export function BorrowModal({ items, onChange, settings, onClose, onSuccess }: Props) {
  const [draft, setDraft] = useState<BorrowFormData | null>(null);
  const [error, setError] = useState('');

  function preview(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const read = (key: string) => sanitizeText(String(data.get(key) ?? ''));
    const form = {
      borrower_name: read('borrower_name'), borrower_nim: read('borrower_nim'),
      borrower_major: read('borrower_major'), supervisor_name: read('supervisor_name'),
      purpose: read('purpose'), notes: read('notes'),
      borrow_date: read('borrow_date'), borrow_time: read('borrow_time'),
      return_date: read('return_date'), return_time: read('return_time'),
    };
    if (!form.borrower_name || !form.borrower_nim || !form.borrower_major || !form.purpose) {
      setError('Lengkapi data peminjam dan keperluan.');
    } else if (form.return_date + form.return_time <= form.borrow_date + form.borrow_time) {
      setError('Waktu kembali harus setelah waktu pinjam.');
    } else {
      setError('');
      setDraft(form);
    }
  }

  function openWhatsApp() {
    if (!draft) return;
    void recordBorrowRequest({
      ...draft,
      items: items.map(({ equipment, quantity }) => ({
        equipment_id: equipment.id, name: equipment.name, quantity,
      })),
      status: 'Draf WhatsApp',
    });
    window.open(generateWhatsAppLink(draft, items, settings), '_blank', 'noopener,noreferrer');
    onSuccess();
  }

  return <Dialog title={draft ? 'Pratinjau permohonan' : 'Formulir peminjaman'} onClose={onClose} wide>
    <form id="request" className="scroll stack" hidden={!!draft} onSubmit={preview} onChange={() => setError('')}>
      <CartItems items={items} onChange={onChange} />
      <div className="fields">
        <label>Nama lengkap<input name="borrower_name" required maxLength={80} autoComplete="name" /></label>
        <label>NIM<input name="borrower_nim" required maxLength={25} /></label>
        <label>Program studi dan tingkat<input name="borrower_major" required maxLength={100} placeholder="Mis. D-III Sanitasi, tingkat 2" list="majors" /></label>
        <datalist id="majors">
          {['D-III Sanitasi', 'D-IV Sanitasi Lingkungan'].flatMap((major, i) =>
            Array.from({ length: i + 3 }, (_, n) => <option key={major + n} value={major + ', tingkat ' + (n + 1)} />))}
        </datalist>
        <label>Pembimbing (opsional)<input name="supervisor_name" maxLength={80} /></label>
      </div>
      <label>Keperluan<input name="purpose" required maxLength={150} placeholder="Nama praktikum atau penelitian" /></label>
      <div className="fields dates">
        <label>Tanggal pinjam<input name="borrow_date" type="date" required min={localDate(0)} defaultValue={localDate(1)} /></label>
        <label>Jam (WIB)<input name="borrow_time" type="time" required defaultValue="09:00" /></label>
        <label>Tanggal kembali<input name="return_date" type="date" required min={localDate(0)} defaultValue={localDate(2)} /></label>
        <label>Jam (WIB)<input name="return_time" type="time" required defaultValue="16:00" /></label>
      </div>
      <label>Catatan (opsional)<textarea name="notes" rows={2} maxLength={400} placeholder="Ukuran, kapasitas, atau kebutuhan lain" /></label>
    </form>
    {draft && <div className="scroll stack">
      <div className="notice">Kirim draf ini dari WhatsApp ke {settings.admin_name}. Salinan draf akan tersimpan di peramban ini.</div>
      <pre>{formatWhatsAppMessageText(draft, items, settings)}</pre>
    </div>}
    {error && <p className="error" role="alert">{error}</p>}
    <footer>
      {draft ? <>
        <button className="secondary" onClick={() => setDraft(null)}>Edit</button>
        <button className="primary" onClick={openWhatsApp}><MessageCircle />Buka WhatsApp</button>
      </> : <button className="primary" type="submit" form="request">Pratinjau permohonan</button>}
    </footer>
  </Dialog>;
}
