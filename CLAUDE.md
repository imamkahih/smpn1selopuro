# Aturan kerja proyek: Website UPT SMP Negeri 1 Selopuro

Pemilik proyek **tidak menulis kode sendiri**. Semua pengerjaan dilakukan oleh Claude. Karena itu, dokumentasi adalah satu-satunya cara pemilik proyek (dan siapa pun yang meneruskan) memahami apa yang terjadi di proyek ini.

Rancangan lengkap ada di [RANCANGAN.md](RANCANGAN.md). Baca itu sebelum mulai bekerja.

@AGENTS.md

Next.js di proyek ini versi 16.5. API-nya bisa berbeda dari yang Anda ingat: baca dokumentasi di `node_modules/next/dist/docs/` sebelum memakai fitur Next yang belum pernah dipakai di proyek ini. Cara kerja kode dijelaskan di [docs/arsitektur.md](docs/arsitektur.md).

Perintah: `npm run dev`, `npm run check` (lint + typecheck + test), `npm run test:e2e`, `npm run build`. Butuh Node.js ≥ 24.15.

## Wajib di setiap perubahan, sekecil apa pun

1. **`CHANGELOG.md`**: tambahkan entri di bagian `[Belum Dirilis]` (format Keep a Changelog: Ditambahkan / Diubah / Diperbaiki / Dihapus). Tulis dalam bahasa Indonesia yang bisa dipahami non-programmer: apa yang berubah dan **dampaknya untuk pengunjung/sekolah**, bukan sekadar nama file.
2. **Dokumen terkait ikut diperbarui** di commit yang sama:
   - Struktur folder, alur data, atau teknologi berubah → `docs/arsitektur.md`
   - Cara mengubah konten berubah → `docs/panduan-konten.md`
   - Cara deploy, variabel lingkungan, atau layanan eksternal berubah → `docs/deploy.md` dan `.env.example`
   - Cara install/menjalankan/menguji berubah → `README.md`
   - Keputusan teknis besar (ganti library, ganti hosting, skema database) → file baru di `docs/adr/`
   - Rencana atau fase berubah → `RANCANGAN.md`
3. **Test**: fitur baru atau perbaikan bug disertai test. Jalankan `npm test` (dan `npm run test:e2e` bila menyentuh tampilan) sebelum menyatakan selesai. Kalau ada test yang gagal, laporkan apa adanya.
4. **Commit** pakai Conventional Commits (`feat:`, `fix:`, `docs:`, `test:`, `chore:`, `refactor:`), pesan dalam bahasa Indonesia.
5. **Rilis**: saat versi dirilis/di-deploy, pindahkan isi `[Belum Dirilis]` ke nomor versi baru (SemVer) beserta tanggalnya.

Pekerjaan **belum dianggap selesai** kalau dokumentasinya belum diperbarui.

## Gaya

- Semua dokumentasi, teks situs, dan pesan commit dalam **bahasa Indonesia**.
- Jelaskan kepada pemilik proyek dengan bahasa sederhana. Istilah teknis boleh dipakai, tapi beri penjelasan singkat.
- **Jangan mengarang data sekolah.** Data resmi hanya dari Dapodik/Sekolah Kita atau dari pihak sekolah. Yang belum ada ditandai `TODO` dan dicatat di daftar data yang dibutuhkan di `RANCANGAN.md`.
- Semua data sekolah diambil dari `src/content/sekolah.ts`, jangan ditulis ulang di komponen.
- Jangan pernah mencatat data pribadi siswa (NIK, KK, password, dokumen) di log.
