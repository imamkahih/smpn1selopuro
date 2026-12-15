# ADR 0002: Analytics dengan Umami + Google Search Console

- **Tanggal:** 2026-12-15
- **Status:** Diterima

## Konteks
Sekolah perlu tahu jumlah pengunjung, asal kunjungan, dan tombol yang diklik (misalnya minat SPMB). Situs belum punya backend, jadi log server belum relevan. Pengunjung didominasi HP, sehingga skrip harus ringan.

## Keputusan
- **Umami** untuk statistik kunjungan dan klik. Skripnya ±2 KB, tanpa cookie, dimuat `afterInteractive`, hanya di build produksi.
- Klik dilacak dengan atribut `data-umami-event` yang dibuat oleh `trackAttrs()` di `src/lib/analytics.ts`, satu-satunya tempat yang tahu soal Umami.
- **Google Search Console** untuk data pencarian (kata kunci, posisi, indeks).

## Alternatif yang dipertimbangkan
- **Google Analytics 4:** gratis dan lengkap, tetapi skripnya jauh lebih berat, memakai cookie (perlu banner persetujuan), dan dashboardnya rumit untuk operator sekolah.
- **Vercel Analytics:** praktis, tetapi terikat ke Vercel, padahal Fase 2 direncanakan pindah ke VPS.

## Konsekuensi
- Tidak perlu banner cookie.
- Fase 2: Umami bisa di-*self-host* di Coolify memakai PostgreSQL yang sama. Cukup isi `NEXT_PUBLIC_UMAMI_SRC`.
- Kalau dinas mewajibkan GA4, cukup ubah `src/lib/analytics.ts` dan `layout.tsx`.
