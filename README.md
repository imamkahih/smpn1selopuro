# Website UPT SMP Negeri 1 Selopuro

Website resmi UPT SMP Negeri 1 Selopuro, Kabupaten Blitar. Saat ini berupa **landing page** (Fase 1) yang ramah SEO dan nyaman dibuka di HP. Ke depan akan dikembangkan menjadi SPMB online, materi pelajaran, dan ulangan online (lihat [RANCANGAN.md](RANCANGAN.md)).

| Dokumen | Isi |
|---|---|
| [RANCANGAN.md](RANCANGAN.md) | Rancangan lengkap, roadmap, dan daftar data yang dibutuhkan dari sekolah |
| [CHANGELOG.md](CHANGELOG.md) | Catatan setiap perubahan |
| [docs/panduan-konten.md](docs/panduan-konten.md) | Cara mengubah data sekolah, berita, foto (untuk operator) |
| [docs/deploy.md](docs/deploy.md) | Cara meng-online-kan website |
| [docs/arsitektur.md](docs/arsitektur.md) | Cara kerja kode & alasan pemilihan teknologi |
| [docs/adr/](docs/adr/) | Catatan keputusan teknis |

## Teknologi

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · Vitest · Playwright · Umami (analytics)

## Kebutuhan

- **Node.js 24.15 atau lebih baru** (cek: `node -v`)
- npm (ikut terpasang bersama Node.js)
- Git

## Menjalankan di komputer sendiri

```bash
npm install          # pasang semua library (sekali saja, atau setelah package.json berubah)
npm run dev          # buka http://localhost:3000. Halaman otomatis diperbarui saat file diubah
```

Variabel lingkungan bersifat opsional saat pengembangan. Kalau dibutuhkan, salin `.env.example` menjadi `.env.local` lalu isi nilainya.

## Perintah yang tersedia

| Perintah | Fungsi |
|---|---|
| `npm run dev` | Server pengembangan |
| `npm run build` | Membuat versi produksi (semua halaman jadi file statis) |
| `npm run start` | Menjalankan hasil build |
| `npm run lint` | Memeriksa gaya & potensi kesalahan kode |
| `npm run typecheck` | Memeriksa tipe TypeScript |
| `npm test` | Unit test + component test (Vitest) |
| `npm run test:watch` | Test otomatis ulang setiap file disimpan |
| `npm run test:coverage` | Test + laporan seberapa banyak kode yang teruji |
| `npm run test:e2e` | Test di browser sungguhan, ukuran laptop & HP (Playwright, otomatis build dulu) |
| `npm run check` | Lint + typecheck + test sekaligus, jalankan sebelum commit |

Test E2E membutuhkan browser Chromium. Pasang sekali dengan `npx playwright install chromium`.

## Struktur folder singkat

```
src/
  app/          halaman, layout, SEO (sitemap, robots, gambar share)
  components/   layout/ (header, footer), sections/ (bagian halaman), ui/ (tombol, kartu)
  content/      DATA: sekolah.ts, konten.ts, spmb.ts, navigasi.ts  ← yang paling sering diubah
  lib/          fungsi bantu: format, seo, analytics
tests/          unit/, components/, e2e/
docs/           dokumentasi
```

Penjelasan lengkap ada di [docs/arsitektur.md](docs/arsitektur.md).

## Aturan kerja

Setiap perubahan wajib dicatat di `CHANGELOG.md`, dokumen terkait ikut diperbarui, dan test harus lolos. Rinciannya ada di [CLAUDE.md](CLAUDE.md).
