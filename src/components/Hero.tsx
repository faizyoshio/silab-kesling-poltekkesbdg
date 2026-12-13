import { Search, X } from 'lucide-react';

interface Props {
  query: string;
  onChange: (value: string) => void;
}

export function Hero({ query, onChange }: Props) {
  return (
    <section className="hero" aria-labelledby="title" data-enter>
      <div className="hero-inner wrap">
        <div className="eyebrow">Jurusan Kesehatan Lingkungan</div>
        <h1 id="title">Katalog Alat Laboratorium</h1>
        <p><label htmlFor="cari-alat">Cari dan ajukan peminjaman alat untuk praktikum atau penelitian.</label></p>
        <form role="search" onSubmit={event => {
          event.preventDefault();
          const catalog = document.getElementById('katalog');
          catalog?.focus({ preventScroll: true });
          catalog?.scrollIntoView({ block: 'start' });
        }}>
          <Search />
          <input id="cari-alat" type="search" aria-label="Cari alat" autoComplete="off" placeholder="Cari nama atau fungsi alat…" value={query} onChange={e => onChange(e.currentTarget.value)} />
          {query && <button className="icon" type="button" aria-label="Hapus pencarian" onClick={e => {
            e.currentTarget.form?.querySelector('input')?.focus();
            onChange('');
          }}><X /></button>}
          <button className="primary">Cari</button>
        </form>
      </div>
    </section>
  );
}
