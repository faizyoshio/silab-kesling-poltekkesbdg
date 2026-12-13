# SILAB Kesling

Katalog referensi dan pengajuan peminjaman alat Jurusan Kesehatan Lingkungan, Poltekkes Kemenkes Bandung. Aplikasi React dan Vite membuat draf pesan WhatsApp. Pengelola laboratorium mengonfirmasi ketersediaan dan jadwal.

## Menjalankan aplikasi

Gunakan Node.js 22.18+ atau 24+. Jalankan `npm ci`, lalu `npm run dev`. Untuk mengecek perubahan gunakan `npm test`, `npm run lint`, dan `npm run build`. Perintah `npm run preview` menyajikan hasil build.

Jika diperlukan, salin `.env.example` ke `.env.local` untuk mengganti nama institusi, logo, kontak PLP, dan jam layanan. Cek kembali nomor WhatsApp dan jam layanan bersama PLP sebelum publikasi. Vercel menggunakan variabel yang sama saat build.

## Status katalog

Data awal mengikuti 55 entri referensi pada [SILAB Kesling](https://labkesling-bandung.vercel.app/). Belum ada daftar inventaris atau dokumentasi unit dari PLP. Pengelompokan berdasarkan bidang praktikum. Stok, lokasi fisik, model, ukuran dan prosedur unit tidak dapat disimpulkan dari foto.

Daftar utama memuat 49 jenis alat. Enam entri berikut tetap dapat dicari melalui bagian “Alat yang perlu dicek ke PLP”. Pemisahan ini merupakan keputusan sementara untuk menghindari tawaran peminjaman yang belum jelas.

| Kelompok | Entri yang ditanyakan | Hal yang perlu dikonfirmasi |
| --- | --- | --- |
| Workshop | Kit uji kualitas air lapangan, cetakan jamban leher angsa | Unit pengelola dan status peminjaman |
| Lab Parasitologi | Kit Kato–Katz, perangkat corong Baermann, penghitung manual | Ketersediaan perangkat dan kelengkapan foto |
| Lab Vektor | Kit uji kerentanan nyamuk | Jenis kit dan dokumentasi unit |

## Memutakhirkan data

1. Edit `src/data/mockEquipment.ts`. Pertahankan ID untuk jenis alat yang sama agar keranjang lama tetap cocok. Gunakan ID baru untuk alat lain.
2. Cocokkan nama, kategori dan kegunaan dengan daftar dari PLP. Isi `keywords` untuk variasi ejaan. Hapus `inquiryOnly` setelah jenis alat dan kelayakan peminjamannya dikonfirmasi.
3. Simpan foto di `public/equipment`, lalu isi `image_url` dengan jalur lokal. Gunakan `photo_verified: true` hanya untuk foto unit yang telah dicocokkan oleh pengelola. Cantumkan sumber gambar referensi di `photo_source` jika diketahui.
4. Periksa kembali pencarian, tampilan foto dan draf peminjaman setelah memperbarui data. Sesuaikan pengujian untuk perubahan status yang disengaja.

Foto produk merupakan referensi dari aset proyek dan sumber yang ditautkan di detail alat. Sebagian aset lama tidak mencantumkan sumber atau lisensi. Ganti dengan dokumentasi milik lab atau pastikan izin penggunaannya sebelum publikasi. Foto sampul mikroskop oleh [Chokniti Khongchum di Pexels](https://www.pexels.com/photo/shallow-focus-photography-of-microscope-2280547/).

## Penyimpanan dan privasi

Keranjang dan maksimal 50 draf terakhir tersimpan di localStorage perangkat. Pengguna tetap harus mengirim pesan di WhatsApp. Riwayat tidak menyatakan bahwa pesan sudah terkirim atau permohonan disetujui.

Jika `VITE_LOG_PASSWORD_HASH` diisi, tampilan riwayat meminta kata sandi yang cocok dengan SHA-256 tersebut. Tanpa konfigurasi ini, riwayat lokal dapat dibuka di perangkat yang sama. Semua variabel Vite di sisi klien bisa dibaca pengguna. Kunci tampilan ini tidak mengenkripsi data atau menyediakan autentikasi server. Hindari memakai perangkat bersama untuk data pribadi.
