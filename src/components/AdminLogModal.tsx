import { useEffect, useState } from 'react';
import type { BorrowRequestRecord } from '../types';
import { getBorrowHistory, verifyLogPassword } from '../lib/storage';
import { Dialog } from './Dialog';

const protectedHistory = Boolean(import.meta.env.VITE_LOG_PASSWORD_HASH?.trim());

export function AdminLogModal({ onClose }: { onClose: () => void }) {
  const [locked, setLocked] = useState(protectedHistory);
  const [logs, setLogs] = useState<BorrowRequestRecord[]>([]);
  const [error, setError] = useState('');
  useEffect(() => {
    if (!locked) getBorrowHistory().then(setLogs).catch(() => setError('Riwayat tidak dapat dibaca.'));
  }, [locked]);
  return <Dialog title="Riwayat peminjaman" onClose={onClose}>
    <div className="scroll stack">
      {locked ? <form className="stack" onSubmit={async e => {
        e.preventDefault();
        const password = new FormData(e.currentTarget).get('password');
        try {
          if (await verifyLogPassword(String(password))) {
            setError('');
            setLocked(false);
          } else setError('Kata sandi tidak sesuai.');
        } catch { setError('Verifikasi tidak dapat dilakukan di peramban ini.'); }
      }}>
        <label>Kata sandi pengelola<input name="password" type="password" autoComplete="current-password" required /></label>
        <button className="primary">Buka riwayat</button>
      </form> : <>
        <p className="notice">Riwayat di perangkat ini hanya mencatat draf. Pengelola mengonfirmasi peminjaman melalui WhatsApp.</p>
        {!logs.length && !error && <p>Belum ada draf peminjaman.</p>}
        {logs.map(log => <article key={log.id} className="record">
          <h3>{log.borrower_name} · {log.borrower_nim}</h3>
          <p>{log.borrower_major} · {log.purpose}</p>
          <p>{log.borrow_date} {log.borrow_time} — {log.return_date} {log.return_time}</p>
          {log.supervisor_name && <p>Pembimbing: {log.supervisor_name}</p>}
          {log.items?.map(row => <div key={row.equipment_id}>{row.quantity} × {row.name}</div>)}
        </article>)}
      </>}
      {error && <p role="alert">{error}</p>}
    </div>
  </Dialog>;
}
