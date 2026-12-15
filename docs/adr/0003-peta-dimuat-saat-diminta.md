# ADR 0003: Peta Google Maps dimuat saat diminta

- **Tanggal:** 2026-12-15
- **Status:** Diterima

## Konteks
Iframe Google Maps berukuran ±1 MB, memperlambat halaman di HP, dan memasang cookie pihak ketiga, sehingga butuh banner persetujuan cookie.

## Keputusan
Bagian Kontak menampilkan kotak peta dengan tombol **"Tampilkan peta"**. Iframe baru dimuat setelah tombol ditekan (`PetaLokasi`, client component). Tautan **"Buka di Google Maps"** juga disediakan untuk navigasi langsung di aplikasi Maps HP.

## Konsekuensi
- Halaman tetap ringan dan tanpa cookie pihak ketiga saat pertama dibuka.
- Pengunjung perlu satu klik tambahan untuk melihat peta. Klik ini dicatat sebagai event `klik_peta`.
