# Rancangan Website UPT SMP Negeri 1 Selopuro

> Fase 1: landing page yang ramah SEO dan responsif.
> Fondasinya disiapkan supaya nanti bisa berkembang ke SPMB/PPDB, materi pelajaran, dan ulangan online.

---

## 1. Data sekolah (sumber resmi)

Sumber: Sekolah Kita (Kemendikdasmen), data semester **2026/2027 Gasal**, diambil 15 Desember 2026.

| Data | Nilai |
|---|---|
| Nama resmi | **UPT SMP Negeri 1 Selopuro** |
| NPSN | 20514418 |
| Status / Bentuk | Negeri / SMP |
| Akreditasi | **A** |
| Alamat | Ds. Jatitengah, Kec. Selopuro, Kab. Blitar, Jawa Timur |
| Koordinat | -8.1316, 112.2975 |
| Telepon | (0342) 691756 |
| Email | smpselopuro1@gmail.com |
| Website | belum ada (inilah yang kita buat) |
| Guru | 36 |
| Siswa | 673 (laki-laki 388, perempuan 285) |
| Rombongan belajar | 23 |
| Ruang kelas / Lab / Perpustakaan | 27 / 3 / 1 |
| Penyelenggaraan | Pagi, 5 hari |
| Luas tanah | 12.260 m² |
| Internet / Listrik | Broadband / PLN 16.500 VA |
| Rasio siswa:guru | 19 |
| Guru berkualifikasi / bersertifikasi / PNS | 100% / 94,44% / 91,67% |

### Data yang tidak ada di Dapodik dan perlu diminta ke sekolah

- [ ] Logo sekolah (sebaiknya SVG atau PNG resolusi tinggi)
- [ ] Nama, foto, dan teks sambutan Kepala Sekolah
- [ ] Visi, misi, dan tujuan sekolah
- [ ] Alamat lengkap: nama jalan, nomor, dan kode pos
- [ ] Sejarah singkat dan tahun berdiri
- [ ] Daftar ekstrakurikuler (beserta foto)
- [ ] Prestasi terbaru (3–6 yang paling menonjol)
- [ ] Program unggulan (misalnya tahfidz, literasi, adiwiyata, P5)
- [ ] Foto: gedung, kelas, lab, perpustakaan, kegiatan (sebaiknya landscape, minimal 1600px)
- [ ] Akun media sosial (Instagram, YouTube, Facebook, TikTok)
- [ ] Jadwal dan alur SPMB tahun ini, kalau sudah ada
- [ ] Domain yang akan dipakai (disarankan `smpn1selopuro.sch.id`)

> Selama data ini belum ada, pakai teks dan gambar placeholder yang jelas ditandai `TODO`, jangan dikarang.

---

## 2. Tujuan & pengunjung

| Pengunjung | Yang dicari | Aksi utama (CTA) |
|---|---|---|
| Calon wali murid (siswa SD kelas 6) | Akreditasi, fasilitas, prestasi, info pendaftaran | **Info SPMB**, WhatsApp/telepon |
| Siswa & wali murid aktif | Pengumuman, agenda, kontak | Pengumuman, (nanti) login |
| Masyarakat / dinas / alumni | Profil, berita, lokasi | Berita, peta |

**Target SEO utama:** orang yang mengetik nama sekolah di Google harus menemukan website resmi ini di urutan pertama, lengkap dengan peta, telepon, dan logo.

---

## 3. Struktur landing page (urutan section)

Satu halaman (`/`) dengan anchor (#) di navigasi. Setiap section ditulis sebagai `<section id="...">` dengan satu `<h2>`.

| # | Section | `id` | Isi | Catatan |
|---|---|---|---|---|
| 0 | **Header** (sticky) | – | Logo + nama, menu, tombol "Info SPMB" | Menu hamburger di mobile |
| 1 | **Hero** | `beranda` | `<h1>` nama sekolah + tagline, foto gedung, 2 CTA, badge "Terakreditasi A" | Satu-satunya `<h1>`. Gambar dengan `priority` (LCP) |
| 2 | **Statistik singkat** | – | 4 angka: 673 siswa · 36 guru · 23 rombel · Akreditasi A | Angka diambil dari satu file data |
| 3 | **Sambutan Kepala Sekolah** | `sambutan` | Foto, nama, kutipan pendek, tautan "Selengkapnya" | |
| 4 | **Profil & Visi Misi** | `profil` | Sejarah singkat, visi, misi (daftar) | |
| 5 | **Program Unggulan** | `program` | 3–6 kartu (ikon + judul + deskripsi) | |
| 6 | **Fasilitas** | `fasilitas` | 27 ruang kelas, 3 lab, perpustakaan, internet, lahan 1,2 ha, dll. | Grid foto + label |
| 7 | **Ekstrakurikuler** | `ekstrakurikuler` | Kartu atau chip per ekskul | |
| 8 | **Prestasi** | `prestasi` | 3–6 prestasi terbaru (tahun, tingkat, nama lomba) | |
| 9 | **Berita & Pengumuman** | `berita` | 3 berita terbaru + "Lihat semua" | Fase 1: data statis. Fase 2: halaman `/berita/[slug]` |
| 10 | **Galeri** | `galeri` | 6–8 foto, lightbox | `loading="lazy"` |
| 11 | **Banner SPMB** | `spmb` | Judul "SPMB 2027/2028", jadwal singkat, CTA | Fase 3 diarahkan ke formulir online |
| 12 | **Lokasi & Kontak** | `kontak` | Alamat, telepon, email, WhatsApp, jam layanan, peta | Peta dimuat lazy (klik untuk memuat atau iframe lazy) |
| 13 | **Footer** | – | Logo, alamat (NAP), tautan cepat, sosmed, tautan Kemendikdasmen/Dinas, © | |

> **Catatan implementasi Fase 1 (15 Des 2026):** urutan akhirnya Hero + statistik → Profil (sambutan, identitas, visi-misi digabung) → **Keunggulan** (bento dari data Dapodik, menggantikan "Program Unggulan" sampai sekolah memberi datanya) → Fasilitas → Ekstrakurikuler → Prestasi → Berita → Galeri → SPMB → Kontak. Bagian yang datanya belum ada diberi label "Contoh tampilan".

### Wireframe: desktop (≥1024px)

```
┌──────────────────────────────────────────────────────────────────┐
│ [Logo] SMPN 1 Selopuro   Beranda Profil Program Berita Kontak [SPMB]│  ← sticky
├──────────────────────────────────────────────────────────────────┤
│  ┌──────────────────────────┐  ┌─────────────────────────────┐   │
│  │ ★ Terakreditasi A         │  │                             │   │
│  │ H1: UPT SMP Negeri 1      │  │      FOTO GEDUNG SEKOLAH     │   │
│  │     Selopuro              │  │                             │   │
│  │ Tagline sekolah…          │  │                             │   │
│  │ [Info SPMB] [Profil →]    │  └─────────────────────────────┘   │
│  └──────────────────────────┘                                     │
├──────────────────────────────────────────────────────────────────┤
│   673 Siswa  │  36 Guru  │  23 Rombel  │  Akreditasi A            │
├──────────────────────────────────────────────────────────────────┤
│  [Foto Kepsek]  "Sambutan…"  — Nama, S.Pd., M.Pd.                │
├──────────────────────────────────────────────────────────────────┤
│  Visi  │  Misi (list)                                             │
├──────────────────────────────────────────────────────────────────┤
│  [Program] [Program] [Program]                                    │
│  [Program] [Program] [Program]                                    │
├──────────────────────────────────────────────────────────────────┤
│  Fasilitas: [foto][foto][foto][foto]                              │
│  Ekskul:  (Pramuka) (PMR) (Futsal) (Paskibra) …                   │
│  Prestasi: [kartu][kartu][kartu]                                  │
├──────────────────────────────────────────────────────────────────┤
│  Berita: [berita 1][berita 2][berita 3]        Lihat semua →      │
│  Galeri: grid 4×2                                                 │
├──────────────────────────────────────────────────────────────────┤
│  ███ SPMB 2027/2028: jadwal · syarat · [Daftar / Info] ███        │
├──────────────────────────────────────────────────────────────────┤
│  Kontak & alamat           │   [ Peta Google Maps ]               │
├──────────────────────────────────────────────────────────────────┤
│  Footer: logo · alamat · tautan · sosmed · ©                      │
└──────────────────────────────────────────────────────────────────┘
```

### Wireframe: mobile (<640px)

```
┌──────────────────────┐
│ [Logo] SMPN 1 Sel. ☰ │  ← sticky, menu jadi drawer
├──────────────────────┤
│ ★ Terakreditasi A     │
│ H1 nama sekolah       │
│ tagline               │
│ [ Info SPMB ]  (full) │
│ [ Profil ]     (full) │
│ [ foto gedung ]       │
├──────────────────────┤
│ 673 Siswa │ 36 Guru   │  ← grid 2×2
│ 23 Rombel │ Akred. A  │
├──────────────────────┤
│ section ditumpuk 1    │
│ kolom, kartu 1 per    │
│ baris, galeri 2 kolom │
├──────────────────────┤
│ Kontak + peta         │
│ Footer                │
└──────────────────────┘
     [💬 WhatsApp]  ← tombol mengambang (opsional)
```

---

## 4. Arah desain

| Token | Usulan | Catatan |
|---|---|---|
| Warna utama | Biru tua `#1E3A8A` | Ganti kalau logo atau seragam sekolah punya warna khas |
| Aksen | Kuning emas `#F59E0B` | Untuk CTA dan badge akreditasi |
| Netral | Slate `#0F172A` (teks), `#F8FAFC` (latar) | Kontras teks minimal 4.5:1 (WCAG AA) |
| Font | **Plus Jakarta Sans** (judul & isi) | Font buatan Indonesia, di-*self-host* lewat `next/font` |
| Radius | 12px kartu, 9999px tombol pill | |
| Breakpoint | `sm 640` · `md 768` · `lg 1024` · `xl 1280` | Mobile-first |
| Lebar konten | max 1200px | |

Prinsip: bersih, banyak foto asli sekolah, tanpa animasi berat. Pengunjung terbanyak kemungkinan wali murid yang membuka dari HP Android dengan sinyal pas-pasan, jadi **kecepatan lebih penting daripada efek**.

### Kekinian, tapi tetap ramah UX

| Unsur kekinian yang dipakai | Batas supaya UX tetap baik |
|---|---|
| Layout **bento grid** untuk statistik & program unggulan | Di HP jadi 1–2 kolom, urutan baca tetap jelas |
| Tipografi besar dan tegas di hero | Teks isi minimal 16px, panjang baris ±65 karakter |
| Kartu membulat, bayangan halus, gradasi lembut | Kontras teks tetap AA (4.5:1), tidak ada teks di atas foto tanpa overlay |
| Header sticky semi-transparan (efek kaca/blur) | Tinggi tetap kecil, tidak menutupi judul saat lompat ke anchor (`scroll-margin-top`) |
| Animasi muncul halus saat scroll | Hanya `opacity`/`transform`, dimatikan untuk `prefers-reduced-motion` |
| Tombol WhatsApp mengambang | Tidak menutupi tombol lain, ada label untuk pembaca layar |
| Mode gelap (opsional, Fase 2) | Mengikuti pengaturan HP |

**Yang sengaja dihindari:** slider hero yang berganti sendiri (jarang dilihat, berat, mengganggu), popup saat halaman dibuka, teks abu-abu tipis yang susah dibaca, ikon tanpa label, dan link yang hanya berupa kata "klik di sini".

**Standar aksesibilitas:** area sentuh minimal 44×44px, fokus keyboard terlihat jelas, link "Lewati ke konten", semua gambar punya `alt`, form (nanti) punya label dan pesan error yang jelas dalam bahasa Indonesia.

---

## 5. Checklist SEO

**On-page**
- [ ] `<html lang="id">`, satu `<h1>`, hierarki `h2`/`h3` rapi, elemen semantik (`header`, `nav`, `main`, `section`, `footer`)
- [ ] `<title>`: `UPT SMP Negeri 1 Selopuro Blitar | Terakreditasi A` (≤ 60 karakter)
- [ ] Meta description (±150 karakter) berisi nama, lokasi, akreditasi, dan ajakan
- [ ] URL canonical, Open Graph + Twitter Card, `og-image` 1200×630
- [ ] Semua gambar punya `alt` deskriptif, `width`/`height` tetap (cegah CLS)
- [ ] Favicon + `apple-touch-icon` + `manifest.webmanifest`

**Structured data (JSON-LD)**: tipe `MiddleSchool` (turunan `EducationalOrganization`)
- `name`, `alternateName` (["SMPN 1 Selopuro", "SMP Negeri 1 Selopuro"]), `url`, `logo`, `image`
- `address` (PostalAddress), `geo` (-8.1316, 112.2975), `telephone`, `email`
- `identifier` NPSN 20514418, `sameAs` (sosmed + halaman Sekolah Kita)
- Fase 2: `NewsArticle` di setiap berita, `BreadcrumbList` di subhalaman

**Teknis**
- [ ] `sitemap.xml` dan `robots.txt` dibuat otomatis
- [ ] HTML statis (SSG), bukan render di sisi klien, supaya Google langsung membaca isinya
- [ ] Target Lighthouse ≥ 95 untuk Performance, SEO, Accessibility, dan Best Practices di mobile
- [ ] Gambar WebP/AVIF + `srcset`, lazy load di bawah lipatan, font `display: swap`
- [ ] Didaftarkan di Google Search Console

**SEO lokal (dampaknya paling besar untuk sekolah)**
- [ ] Klaim atau perbarui **Google Business Profile** sekolah dan arahkan ke website
- [ ] NAP (nama, alamat, telepon) **sama persis** di website, Google Maps, dan sosmed
- [ ] Isi kolom "Website" di Dapodik dengan domain baru (sekarang masih "Belum Terisi")

**Kata kunci sasaran**: SMPN 1 Selopuro · SMP Negeri 1 Selopuro Blitar · UPT SMPN 1 Selopuro · SPMB / PPDB SMPN 1 Selopuro · SMP negeri di Selopuro Blitar

> Catatan: sejak 2025 PPDB berganti nama menjadi **SPMB** (Sistem Penerimaan Murid Baru). Di halaman pakai "SPMB", tapi sebut juga "PPDB" di teks karena orang masih mencarinya dengan kata itu.

---

## 6. Tech stack (rekomendasi)

**Next.js (App Router) + TypeScript + Tailwind CSS**

| Alasan | Penjelasan |
|---|---|
| SEO | Halaman di-*generate* statis (SSG), Metadata API untuk title/OG, `sitemap.ts` dan `robots.ts` bawaan |
| Siap berkembang | Satu codebase untuk landing → berita → SPMB (form + database) → LMS/ulangan (login, role, bank soal) |
| Performa | `next/image` (otomatis WebP + srcset), `next/font` (font self-host, tanpa layout shift) |
| Hosting | Fase 1 bisa gratis (Vercel atau Cloudflare Pages, atau `output: 'export'` ke hosting biasa) |

**Keputusan:** Next.js + TypeScript + Tailwind CSS, database **PostgreSQL** mulai Fase 2/3.

| Lapisan | Pilihan | Kapan dipasang |
|---|---|---|
| Framework | Next.js (App Router) + TypeScript | Fase 1 |
| Styling | Tailwind CSS | Fase 1 |
| Database | **PostgreSQL** | Fase 2/3 (saat mulai ada data yang disimpan) |
| ORM & migrasi | Prisma (skema jelas, migrasi otomatis, ramah pemula) | Bersama PostgreSQL |
| Login | Auth.js / Better Auth, role admin-guru-siswa | Fase 4 |
| Validasi form | Zod (dipakai di form dan di server) | Fase 3 |

### Deploy: yang tidak menyusahkan

Semuanya dibungkus **Docker** sejak awal. Artinya aplikasi bisa dipindah dari satu hosting ke hosting lain tanpa mengubah kode.

**Fase 1 (landing page, belum ada database):**
Vercel atau Cloudflare Pages, gratis. Hubungkan ke repo GitHub; setiap `git push` otomatis online dalam ±1 menit, lengkap dengan HTTPS.

**Fase 2 ke atas (sudah ada PostgreSQL): disarankan VPS + Coolify**

| | VPS + Coolify ✅ | Vercel + Neon/Supabase |
|---|---|---|
| Cara deploy | `git push`, Coolify build & jalankan otomatis (mirip Vercel, tapi di server sendiri) | `git push` |
| PostgreSQL | Satu klik di dashboard Coolify, backup terjadwal otomatis | Layanan terpisah, paket gratis terbatas & database "tidur" kalau tidak dipakai |
| Lokasi data | **Server di Indonesia**, lebih aman untuk data pribadi siswa (UU PDP) | Biasanya di Singapura/luar negeri |
| Ujian serentak ratusan siswa | Kuat, tidak ada batas waktu per request | Bisa kena batas fungsi serverless |
| Biaya | ±Rp 60–150 ribu/bulan (VPS 2 vCPU, 4 GB RAM) | Gratis di awal, mahal saat ramai |
| Ketentuan | Bebas | Paket gratis Vercel hanya untuk non-komersial |

> **Coolify** adalah panel open-source (gratis) yang dipasang sekali di VPS. Setelah itu deploy, SSL, database, backup, dan melihat log aplikasi semuanya lewat dashboard web, tanpa perlu hafal perintah server.

Jalur aman: mulai di Vercel (gratis) untuk Fase 1, pindah ke VPS + Coolify saat SPMB online dibangun. Karena sudah pakai Docker, pindahnya hanya ganti tempat deploy.

**Alternatif stack:** Laravel + Blade + Tailwind, kalau sekolah hanya punya hosting cPanel (PHP). Tidak dipakai di proyek ini.

---

## 7. Struktur folder (Next.js)

```
smpn1selopuro/
├─ public/
│  ├─ images/            # foto sekolah (dioptimasi), logo.svg
│  ├─ og-image.jpg       # 1200×630 untuk share WhatsApp/FB
│  └─ favicon.ico, icon.png, apple-icon.png
├─ src/
│  ├─ app/
│  │  ├─ layout.tsx      # <html lang="id">, font, metadata global, JSON-LD sekolah
│  │  ├─ page.tsx        # LANDING PAGE: menyusun semua section
│  │  ├─ sitemap.ts
│  │  ├─ robots.ts
│  │  ├─ manifest.ts
│  │  ├─ not-found.tsx
│  │  │  ── nanti ──────────────────────────────
│  │  ├─ berita/[slug]/  # Fase 2
│  │  ├─ profil/         # Fase 2: profil lengkap, guru & staf
│  │  ├─ spmb/           # Fase 3: info + formulir pendaftaran
│  │  ├─ (auth)/login/   # Fase 4
│  │  └─ (dashboard)/    # Fase 4: siswa, guru, admin
│  ├─ components/
│  │  ├─ layout/         # Header, MobileNav, Footer
│  │  ├─ sections/       # Hero, Stats, Sambutan, ProfilVisiMisi, Program,
│  │  │                  # Fasilitas, Ekstrakurikuler, Prestasi, Berita,
│  │  │                  # Galeri, SpmbBanner, Kontak
│  │  └─ ui/             # Button, Card, SectionHeading, Container, Badge
│  ├─ content/
│  │  ├─ sekolah.ts      # SATU sumber data: nama, NPSN, alamat, statistik, kontak
│  │  ├─ program.ts, ekskul.ts, prestasi.ts, galeri.ts
│  │  └─ berita/*.mdx    # berita ditulis sebagai file (Fase 1–2)
│  └─ lib/
│     ├─ seo.ts          # helper metadata + builder JSON-LD
│     ├─ analytics.ts    # track(event): pembungkus Umami (Fase 1)
│     ├─ logger.ts       # logger terpusat (Fase 2+, saat ada backend)
│     └─ utils.ts
├─ tests/
│  ├─ unit/              # Vitest: fungsi lib/ dan data content/
│  ├─ components/        # Vitest + Testing Library: tiap section
│  └─ e2e/               # Playwright: alur di browser sungguhan
├─ docs/
│  ├─ arsitektur.md      # gambaran sistem & keputusan teknis
│  ├─ panduan-konten.md  # cara ubah data sekolah/berita (untuk non-programmer)
│  ├─ deploy.md          # langkah deploy Vercel & VPS + Coolify
│  └─ adr/               # catatan keputusan penting (1 file per keputusan)
├─ .github/workflows/ci.yml  # lint + test + build otomatis tiap push
├─ Dockerfile
├─ docker-compose.yml    # Fase 2+: app + PostgreSQL untuk lokal
├─ .env.example          # daftar variabel lingkungan (tanpa nilai rahasia)
├─ README.md             # cara install, jalankan, test, deploy
├─ CHANGELOG.md          # log perubahan per versi
├─ RANCANGAN.md          # dokumen ini
├─ next.config.ts
├─ vitest.config.mts, playwright.config.ts
└─ package.json
```

Kunci arsitekturnya: **semua data sekolah ada di `content/sekolah.ts`**. Header, footer, statistik, JSON-LD, dan kontak membaca dari file yang sama, jadi kalau nomor telepon atau jumlah siswa berubah, cukup diubah di satu tempat. Nantinya file ini bisa diganti dengan data dari database tanpa mengubah komponen.

---

## 8. Roadmap

| Fase | Lingkup | Kebutuhan baru |
|---|---|---|
| **1. Landing page** ← sekarang | Satu halaman, SEO, responsif, data statis | – |
| 2. Konten | Halaman berita/pengumuman, profil lengkap, guru & staf, galeri | CMS atau panel admin sederhana |
| 3. SPMB online | Info jalur & jadwal, formulir pendaftaran, unggah berkas, cek status, pengumuman hasil | Database, penyimpanan file, perlindungan data pribadi (UU PDP) |
| 4. Akademik | Login siswa/guru, materi per mapel/kelas, tugas | Auth + role (admin/guru/siswa) |
| 5. Ulangan online (CBT) | Bank soal, jadwal ujian, timer, acak soal, koreksi otomatis, rekap nilai | Server yang lebih kuat saat ujian serentak |

> Untuk fase 3 ke atas, hosting statis gratis tidak cukup lagi. Perlu VPS atau layanan seperti Vercel + Neon/Supabase, dan backup data rutin.

---

## 9. Standar kualitas: testing, dokumentasi, log

### Testing

| Jenis | Alat | Yang dites | Kapan |
|---|---|---|---|
| Unit test | **Vitest** | Fungsi di `lib/` (builder JSON-LD, metadata, format nomor WA/telepon), validitas data `content/` (misalnya total siswa = laki-laki + perempuan, semua gambar punya alt) | Fase 1 |
| Component test | Vitest + **React Testing Library** | Tiap section tampil dengan data yang benar, hanya ada satu `<h1>`, menu mobile buka-tutup, link kontak benar | Fase 1 |
| E2E test | **Playwright** | Halaman terbuka di ukuran HP & desktop, navigasi anchor berfungsi, tidak ada error di konsol | Fase 1 (sedikit), diperbanyak di Fase 3 untuk alur SPMB |
| Aksesibilitas | axe-core (di Playwright) | Kontras, label, struktur heading | Fase 1 |
| Database | Vitest + PostgreSQL di Docker | Query & aturan bisnis SPMB/ujian | Fase 3+ |

Target: semua test lolos sebelum deploy. **GitHub Actions** menjalankan lint, type-check, test, dan build otomatis di setiap push; kalau gagal, deploy tidak jalan.

Perintah yang disiapkan: `npm test` (unit + komponen), `npm run test:e2e`, `npm run test:coverage`.

### Dokumentasi

| File | Untuk siapa | Isi |
|---|---|---|
| `README.md` | Developer | Kebutuhan, install, menjalankan lokal, test, deploy singkat |
| `docs/panduan-konten.md` | Operator/admin sekolah | Cara mengubah data sekolah, menambah berita, mengganti foto, dengan contoh |
| `docs/arsitektur.md` | Developer | Struktur folder, alur data, alasan pemilihan teknologi |
| `docs/deploy.md` | Developer/admin server | Langkah deploy ke Vercel, lalu ke VPS + Coolify, backup & restore PostgreSQL |
| `docs/adr/` | Developer | Catatan keputusan besar (contoh: "kenapa Prisma", "kenapa Coolify") |

#### Isi `docs/deploy.md` (panduan langkah demi langkah, ada contoh perintah & screenshot)

**A. Fase 1: deploy ke Vercel (gratis)**
1. Persiapan: akun GitHub, upload kode ke repo
2. Hubungkan repo ke Vercel, isi variabel lingkungan (ID Umami, URL situs)
3. Deploy pertama & cek hasilnya
4. Pasang domain (`smpn1selopuro.sch.id`): pengaturan DNS di panel domain, HTTPS otomatis
5. Setelah online: daftarkan ke Google Search Console, kirim `sitemap.xml`, isi kolom website di Dapodik & Google Business Profile
6. Cara update: edit → `git push` → otomatis online; cara kembali ke versi sebelumnya (rollback) kalau ada masalah

**B. Fase 2+: pindah ke VPS + Coolify (saat sudah ada PostgreSQL)**
1. Memilih & menyewa VPS (spesifikasi minimal, lokasi Indonesia)
2. Mengamankan server dasar: login SSH dengan key, firewall, update otomatis
3. Memasang Coolify (satu perintah) dan membuat akun admin
4. Membuat database PostgreSQL di Coolify
5. Menghubungkan repo GitHub, mengisi variabel lingkungan, deploy otomatis tiap push
6. Menjalankan migrasi database (Prisma)
7. Memindahkan domain dari Vercel ke VPS tanpa situs mati
8. **Backup terjadwal** PostgreSQL + cara **restore** (diuji, bukan hanya ditulis)
9. Melihat log aplikasi & memantau server
10. Checklist sebelum SPMB/ujian dibuka: uji beban, backup terbaru, kontak darurat

**C. Masalah yang sering terjadi & solusinya** (build gagal, domain belum aktif, database tidak tersambung, dll.)
| Komentar kode | Developer | Hanya untuk hal yang tidak jelas dari kodenya sendiri |

### Analytics (Fase 1)

Landing page belum punya backend, jadi yang dibutuhkan sekarang adalah **analytics**: berapa yang berkunjung, dari mana, pakai perangkat apa, dan tombol apa yang diklik.

| Alat | Fungsi | Biaya |
|---|---|---|
| **Google Search Console** (wajib) | Kata kunci yang dipakai orang untuk menemukan sekolah, posisi di Google, halaman yang terindeks, error SEO | Gratis |
| **Umami** (disarankan) | Pengunjung, halaman, asal kunjungan (Google/WA/IG), perangkat, kota, dan klik tombol | Umami Cloud punya paket gratis; nanti bisa di-*self-host* di Coolify memakai PostgreSQL yang sama |

**Kenapa Umami, bukan Google Analytics 4:**
- Skripnya sangat kecil (±2 KB), jadi skor Lighthouse tetap tinggi. GA4 jauh lebih berat.
- Tidak memakai cookie, jadi **tidak perlu banner persetujuan cookie** yang mengganggu pengunjung.
- Dashboardnya sederhana dan bisa langsung dibaca kepala sekolah atau operator tanpa pelatihan.
- Kalau dinas atau sekolah mewajibkan GA4, tetap bisa ditambahkan nanti.

**Event yang dilacak** (selain kunjungan halaman):

| Event | Tujuan |
|---|---|
| `klik_spmb` | Seberapa banyak orang yang tertarik mendaftar |
| `klik_whatsapp`, `klik_telepon`, `klik_email` | Saluran kontak mana yang paling dipakai |
| `klik_peta` | Berapa yang mencari lokasi sekolah |
| `klik_sosmed` (dengan nama platform) | Medsos mana yang paling efektif |
| `lihat_berita` (dengan judul) | Berita/pengumuman yang paling dibaca |

Implementasinya lewat satu pembungkus `lib/analytics.ts` berisi fungsi `track(namaEvent, data)`. Komponen hanya memanggil `track(...)`, jadi kalau penyedia analytics diganti, cukup ubah satu file. Fungsi ini juga diuji dengan unit test. Skrip dimuat setelah halaman tampil (`next/script` `afterInteractive`) dan **tidak aktif di mode development**, supaya data tidak tercampur kunjungan developer.

### Log perubahan (`CHANGELOG.md`, mulai Fase 1)

Format *Keep a Changelog* + versi *Semantic Versioning* (`v1.0.0`, `v1.1.0`, …). Setiap fitur, perbaikan, atau perubahan konten penting dicatat dengan tanggal. Commit pakai format *Conventional Commits* (`feat:`, `fix:`, `docs:`, …) supaya riwayatnya rapi.

### Log aplikasi (mulai Fase 2, saat sudah ada backend)

Belum dipasang di Fase 1 karena belum ada request ke server yang perlu dicatat. Saat backend dan database mulai dipakai:
- Logger **pino** (format JSON) lewat `lib/logger.ts`, level `error`/`warn`/`info`/`debug`
- Yang dicatat: error server, pendaftaran SPMB masuk, login gagal, dan **audit log** aksi admin (siapa mengubah apa, kapan) di tabel PostgreSQL
- **Tidak boleh dicatat:** password, NIK, nomor KK, isi dokumen siswa (UU PDP)
- Dilihat lewat dashboard Coolify

---

## 10. Definisi "selesai" untuk Fase 1

- [ ] Semua section di atas tampil rapi di 360px, 768px, 1024px, dan 1440px
- [ ] Lighthouse mobile ≥ 95 di keempat kategori
- [ ] JSON-LD lolos [Rich Results Test](https://search.google.com/test/rich-results)
- [ ] Tidak ada data karangan: yang belum ada ditandai `TODO`
- [ ] Bisa di-*deploy* dan didaftarkan ke Google Search Console
- [ ] Unit, component, dan E2E test lolos; CI di GitHub Actions hijau
- [ ] Umami terpasang dan event klik (SPMB, WhatsApp, telepon, peta) tercatat
- [ ] `README.md`, `docs/panduan-konten.md`, `docs/deploy.md`, dan `CHANGELOG.md` (v1.0.0) sudah ditulis
