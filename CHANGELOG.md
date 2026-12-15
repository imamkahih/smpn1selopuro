# Catatan Perubahan (Changelog)

Semua perubahan penting pada website UPT SMP Negeri 1 Selopuro dicatat di sini.

Format mengikuti [Keep a Changelog](https://keepachangelog.com/id-ID/1.1.0/), dan penomoran versi mengikuti [Semantic Versioning](https://semver.org/lang/id/):
- **Versi mayor** (`2.0.0`): perubahan besar, misalnya fase baru seperti SPMB online
- **Versi minor** (`1.1.0`): fitur atau bagian halaman baru
- **Versi patch** (`1.0.1`): perbaikan kecil atau pembaruan konten

## [Belum Dirilis]

### Ditambahkan
- 2026-12-15: **Landing page Fase 1.** Satu halaman yang nyaman dibuka di HP maupun laptop, berisi:
  - **Bagian atas (hero):** nama sekolah, badge "Terakreditasi A", tombol Info SPMB, dan 4 angka utama (673 siswa, 36 guru, 23 rombel, akreditasi A) dari Dapodik semester 2026/2027 Gasal.
  - **Profil:** sambutan kepala sekolah, identitas sekolah (NPSN, status, waktu belajar), visi & misi.
  - **Keunggulan:** fakta resmi dalam tata letak *bento*, yaitu akreditasi A, 100% guru berkualifikasi, 94,44% guru bersertifikat pendidik, rasio 1 guru : 19 siswa, dan lahan 1,2 ha.
  - **Fasilitas:** 27 ruang kelas, 3 laboratorium, perpustakaan, internet broadband, luas lahan.
  - **Ekstrakurikuler, Prestasi, Berita, Galeri:** tata letak sudah jadi, isinya masih **contoh** dan diberi label "Contoh tampilan · data asli menyusul".
  - **SPMB 2027/2028:** menyebut "SPMB (dulu PPDB)", jadwal tampil otomatis setelah diisi, plus tombol telepon & email sekolah.
  - **Kontak:** alamat, telepon, email, tautan Google Maps. Peta baru dimuat setelah tombol ditekan, supaya halaman tetap ringan dan tanpa cookie.
  - Menu sticky, menu khusus HP, footer, halaman 404 berbahasa Indonesia, dan tombol WhatsApp yang otomatis muncul setelah nomornya diisi.
- 2026-12-15: **SEO.** Judul & deskripsi halaman, data terstruktur sekolah (schema.org `MiddleSchool` dengan NPSN, alamat, koordinat), `sitemap.xml`, `robots.txt`, gambar pratinjau otomatis saat link dibagikan di WhatsApp/Facebook, favicon sementara.
- 2026-12-15: **Analytics.** Umami siap dipasang (aktif setelah Website ID diisi). Klik tombol SPMB, telepon, email, WhatsApp, peta, dan media sosial tercatat.
- 2026-12-15: **Aksesibilitas.** Link "Lewati ke konten", area sentuh minimal 44 px, teks alternatif untuk semua gambar, animasi otomatis mati untuk pengguna yang memilih "kurangi gerakan".
- 2026-12-15: **Performa.** Skor Lighthouse mobile 97–100 untuk Performance dan 100 untuk Accessibility, Best Practices, serta SEO. Efek cahaya latar dibuat dengan gradasi ringan supaya tetap cepat di HP murah.
- 2026-12-15: **Test otomatis.** 52 unit & component test (Vitest), termasuk pemeriksaan salah ketik data sekolah, plus test E2E di browser ukuran laptop & HP (Playwright + pemeriksaan aksesibilitas axe).
- 2026-12-15: **CI GitHub Actions.** Lint, type-check, test, dan build berjalan otomatis setiap push.
- 2026-12-15: **Siap deploy.** Panduan Vercel langkah demi langkah, `Dockerfile` untuk VPS + Coolify nanti, dan `.env.example`.
- 2026-12-15: **Dokumentasi:** `README.md`, `docs/panduan-konten.md` (untuk operator sekolah), `docs/arsitektur.md`, `docs/deploy.md`, dan 3 catatan keputusan di `docs/adr/`.
- 2026-12-15: Rancangan website (`RANCANGAN.md`):
  - data resmi sekolah dari Dapodik/Sekolah Kita (semester 2026/2027 Gasal)
  - urutan isi landing page dan sketsa tampilan untuk HP dan laptop
  - arah desain dan standar UI/UX
  - checklist SEO
  - pilihan teknologi (Next.js, nanti PostgreSQL)
  - rencana deploy (Vercel, lalu VPS + Coolify)
  - standar testing, dokumentasi, analytics (Umami + Google Search Console), dan log
  - roadmap 5 fase
- 2026-12-15: Aturan kerja proyek (`CLAUDE.md`): setiap perubahan wajib dicatat di changelog, dokumen terkait ikut diperbarui, dan disertai test.
- 2026-12-15: Catatan perubahan ini (`CHANGELOG.md`).

### Catatan
- Logo di header & favicon masih **monogram sementara** (perisai bertuliskan "1"), bukan logo resmi sekolah.
- Data yang masih ditunggu dari sekolah tercatat di `RANCANGAN.md` bagian 1.
