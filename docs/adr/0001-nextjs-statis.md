# ADR 0001: Next.js dengan halaman statis

- **Tanggal:** 2026-12-15
- **Status:** Diterima

## Konteks
Website harus ramah SEO, cepat di HP dengan sinyal terbatas, murah atau gratis di Fase 1, dan bisa berkembang menjadi SPMB online, LMS, dan ujian online tanpa ganti teknologi.

## Keputusan
Memakai **Next.js 16 (App Router) + TypeScript + Tailwind CSS 4**. Di Fase 1 seluruh halaman di-*prerender* menjadi HTML statis. Data sekolah disimpan di file TypeScript (`src/content/`), belum di database atau CMS.

## Alternatif yang dipertimbangkan
- **Laravel + Blade:** cocok untuk hosting cPanel, tetapi ekosistem front-end-nya kurang modern dan butuh hosting PHP sejak awal.
- **Astro:** sangat baik untuk situs statis, tetapi Fase 3–5 (login, form, ujian) lebih alami dibangun di Next.js.
- **CMS sejak awal (Payload, WordPress):** menambah database & hosting padahal kontennya belum banyak. Ditunda ke Fase 2.

## Konsekuensi
- Deploy gratis di Vercel, dan HTML statis mudah dibaca Google.
- Mengubah konten masih harus lewat file + git (lihat `docs/panduan-konten.md`) sampai panel admin dibuat di Fase 2.
- `output: "standalone"` + `Dockerfile` disiapkan supaya bisa pindah ke VPS tanpa mengubah kode.
