# Arsitektur

Gambaran cara kerja kode website. Untuk rencana jangka panjang, lihat [RANCANGAN.md](../RANCANGAN.md).

## Ringkasan

- **Next.js 16 (App Router)**, dengan `cacheComponents` dan `partialPrefetching` aktif (bawaan Next 16.5).
- **Fase 1 tidak punya backend atau database.** Saat `npm run build`, semua halaman diubah menjadi HTML statis. Google langsung membaca isinya, dan situs bisa disajikan dari CDN dengan sangat cepat.
- **Semua data ada di `src/content/`**. Komponen hanya menampilkan data dan tidak boleh menulis data sekolah langsung.

```
src/content/*.ts  ──►  src/components/sections/*  ──►  src/app/page.tsx  ──►  HTML statis
       │                                                     ▲
       └──►  src/lib/seo.ts  ──►  JSON-LD, sitemap, OG ──────┘
```

## Struktur folder

| Lokasi | Isi |
|---|---|
| `src/app/layout.tsx` | Kerangka halaman: `<html lang="id">`, font, metadata SEO global, JSON-LD sekolah, skrip Umami, link "Lewati ke konten" |
| `src/app/page.tsx` | Landing page: menyusun section sesuai urutan tampil |
| `src/app/sitemap.ts`, `robots.ts`, `manifest.ts` | `/sitemap.xml`, `/robots.txt`, `/manifest.webmanifest` |
| `src/app/opengraph-image.tsx` | Gambar pratinjau saat link dibagikan (dibuat otomatis saat build) |
| `src/app/icon.svg` | Favicon (monogram sementara, ganti dengan logo resmi) |
| `src/app/not-found.tsx` | Halaman 404 |
| `src/components/layout/` | `Header`, `MobileNav` (client), `Footer`, `Logo`, `WhatsappMengambang` |
| `src/components/sections/` | Satu file per bagian halaman. `PetaLokasi` adalah client component |
| `src/components/ui/index.tsx` | Komponen dasar: `Container`, `Section`, `SectionHeading`, `TombolLink`, `FotoPlaceholder`, `ContohBadge`, `cx` |
| `src/content/` | `sekolah.ts` (data inti), `konten.ts` (ekskul/prestasi/berita/galeri), `spmb.ts`, `navigasi.ts` |
| `src/lib/format.ts` | Format angka/tanggal Indonesia, tautan telepon/WA/peta, alamat |
| `src/lib/seo.ts` | `getSiteUrl`, `sekolahJsonLd` (schema.org `MiddleSchool`), `serializeJsonLd` |
| `src/lib/analytics.ts` | `trackAttrs` (atribut pelacakan klik), `getUmamiConfig` |
| `tests/` | `unit/` (lib & data), `components/` (render + interaksi), `e2e/` (browser sungguhan) |

## Keputusan penting

### Server vs client component
Hampir semua komponen adalah **server component**: tidak mengirim JavaScript ke browser. Hanya dua yang berupa client component (`"use client"`), karena butuh interaksi:
- `MobileNav`: buka/tutup menu HP, tutup dengan Esc
- `PetaLokasi`: memuat peta Google Maps setelah tombol ditekan

### Data kosong & "Contoh tampilan"
- Di `sekolah.ts`, nilai `null` berarti belum ada data. WhatsApp, jam layanan, dan media sosial **disembunyikan**. Sambutan dan visi-misi menampilkan **teks contoh + label "Contoh tampilan"** supaya tata letaknya tetap terlihat.
- Di `konten.ts`, `contoh: true` memunculkan label yang sama pada section terkait.
- Data tidak pernah dikarang. Semua angka berasal dari Dapodik (`sumberData`).

### SEO
- Satu `<h1>` (nama sekolah). Setiap section punya `<h2>` yang terhubung lewat `aria-labelledby`.
- Metadata di `layout.tsx`: title, description, canonical, Open Graph, Twitter card.
- JSON-LD `MiddleSchool` berisi nama, alamat, koordinat, telepon, email, dan NPSN.
- `getSiteUrl()` menentukan domain: `NEXT_PUBLIC_SITE_URL`, lalu domain produksi Vercel, lalu localhost.

### Analytics (Umami)
- Skrip hanya dipasang kalau `NODE_ENV=production` **dan** `NEXT_PUBLIC_UMAMI_WEBSITE_ID` terisi.
- Klik dilacak lewat atribut `data-umami-event`, yang dihasilkan oleh `trackAttrs()`, jadi tidak butuh JavaScript tambahan di komponen.
- Event: `klik_spmb`, `klik_telepon`, `klik_email`, `klik_whatsapp`, `klik_peta`, `klik_sosmed` (masing-masing membawa data `lokasi` atau `platform`), dan `lihat_berita` (disiapkan untuk Fase 2).

### Performa & UX
- Font Plus Jakarta Sans di-*self-host* oleh `next/font`, tanpa request ke Google saat halaman dibuka.
- Animasi muncul saat scroll memakai CSS murni (`animation-timeline: view()`, kelas `.reveal`), dan otomatis mati untuk `prefers-reduced-motion`.
- Peta Google Maps tidak dimuat otomatis. Ukurannya sekitar 1 MB dan memasang cookie pihak ketiga.
- `scroll-padding-top` menjaga judul section tidak tertutup header sticky.
- Cahaya latar di hero & SPMB memakai `radial-gradient`, **bukan** `filter: blur()` pada elemen besar. Blur besar sempat membuat skor performa Lighthouse mobile turun ke 76 (TBT 1,27 detik). Pakai `backdrop-blur` hanya di header.
- Hasil Lighthouse mobile (build produksi, 15 Des 2026): Performance 97–100, Accessibility 100, Best Practices 100, SEO 100.
- Area sentuh minimal 44 px (`min-h-11`).

### Desain
- Token warna ada di `src/app/globals.css` (`@theme`): `brand-*` (biru, utama), `aksen-*` (kuning, CTA dan badge).
- Gaya: bento grid, kartu membulat (`rounded-3xl`/`rounded-[2rem]`), header semi-transparan dengan blur.

## Deploy
- `next.config.ts` memakai `output: "standalone"` untuk Docker (VPS + Coolify). Vercel mengabaikan opsi ini.
- Lihat [deploy.md](deploy.md).

## Fase berikutnya (belum dibangun)
- Halaman `/berita/[slug]` + event `lihat_berita` + entri sitemap per berita
- PostgreSQL + Prisma, logger pino (`src/lib/logger.ts`), auth
- Rincian ada di [RANCANGAN.md](../RANCANGAN.md) §8
