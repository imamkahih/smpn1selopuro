# Panduan Deploy

Cara meng-online-kan website, dari nol sampai bisa dibuka di domain sekolah.

| Bagian | Kapan dipakai |
|---|---|
| [A. Vercel](#a-fase-1-deploy-ke-vercel-gratis) | **Sekarang** (Fase 1, landing page tanpa database) |
| [B. Uji Docker di komputer sendiri](#b-uji-image-docker-di-komputer-sendiri-opsional) | Opsional, untuk memastikan siap pindah ke VPS |
| [C. VPS + Coolify](#c-fase-2-pindah-ke-vps--coolify) | Fase 2, saat mulai ada database PostgreSQL |
| [D. Masalah umum](#d-masalah-umum--solusinya) | Kalau ada yang tidak berjalan |

---

## A. Fase 1: deploy ke Vercel (gratis)

**Hasil akhir:** setiap kali kode di-*push* ke GitHub, website otomatis diperbarui dalam ±1 menit, lengkap dengan HTTPS.

### A1. Siapkan akun

1. **GitHub**: daftar di https://github.com/signup. Sebaiknya pakai email sekolah, supaya akun tidak hilang kalau pengelola berganti.
2. **Vercel**: daftar di https://vercel.com/signup, pilih **Continue with GitHub**, lalu pilih paket **Hobby** (gratis, untuk penggunaan non-komersial seperti website sekolah).

### A2. Upload kode ke GitHub

1. Di GitHub, klik **New repository**. Nama: `smpn1selopuro`, visibilitas **Private**. Jangan centang "Add a README".
2. Di folder proyek, jalankan (ganti `NAMA-AKUN` dengan nama akun GitHub):

```bash
git init -b main
git add .
git commit -m "feat: landing page fase 1"
git remote add origin https://github.com/NAMA-AKUN/smpn1selopuro.git
git push -u origin main
```

3. Buka tab **Actions** di repo GitHub. Workflow **CI** akan berjalan (lint, test, build, E2E). Tunggu sampai muncul centang hijau ✅.

### A3. Hubungkan ke Vercel

1. Di dashboard Vercel: **Add New… → Project**.
2. Di **Import Git Repository**, pilih `smpn1selopuro`. Kalau tidak muncul, klik **Adjust GitHub App Permissions** dan beri akses ke repo tersebut.
3. Vercel otomatis mengenali **Next.js**. Biarkan *Build Command* dan *Output Directory* default.
4. Buka **Environment Variables**. Semua opsional untuk deploy pertama:

| Nama | Nilai | Kapan diisi |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | `https://smpn1selopuro.sch.id` | Setelah domain aktif (langkah A5). Selama kosong, otomatis memakai alamat `*.vercel.app` |
| `NEXT_PUBLIC_UMAMI_WEBSITE_ID` | ID dari Umami | Setelah langkah A6 |

5. Klik **Deploy**. Tunggu ±1–2 menit.

> Vercel memakai Node.js versi 24 sesuai `"engines"` di `package.json`. Tidak perlu diatur manual.

### A4. Cek hasil deploy pertama

Buka alamat yang diberikan Vercel (misalnya `https://smpn1selopuro.vercel.app`), lalu periksa:

- [ ] Halaman tampil normal di laptop **dan** HP
- [ ] `…/robots.txt` dan `…/sitemap.xml` terbuka
- [ ] Bagikan link ke WhatsApp sendiri: muncul gambar pratinjau biru bertuliskan nama sekolah
- [ ] Data terstruktur valid di https://search.google.com/test/rich-results (masukkan alamat situs)
- [ ] Skor PageSpeed di https://pagespeed.web.dev bagus untuk mobile

### A5. Pasang domain sekolah (`.sch.id`)

**Mendaftarkan domain `.sch.id`** dilakukan lewat registrar resmi PANDI. Persyaratannya biasanya berupa surat permohonan dari kepala sekolah, dokumen izin operasional/SK sekolah, dan identitas penanggung jawab. Persyaratan bisa berubah, jadi pastikan ke registrar yang dipilih. Biayanya tahunan.

**Menghubungkan domain ke Vercel:**
1. Vercel → Project → **Settings → Domains → Add**. Masukkan `smpn1selopuro.sch.id` (tambahkan juga `www.smpn1selopuro.sch.id`, lalu pilih redirect ke domain utama).
2. Vercel menampilkan **record DNS** yang harus dibuat, biasanya:
   - `A` untuk `@` (domain utama) → alamat IP dari Vercel
   - `CNAME` untuk `www` → alamat dari Vercel
   **Salin nilai persis seperti yang ditampilkan Vercel**, karena nilainya bisa berbeda per proyek.
3. Masuk ke panel DNS di registrar domain, buat record tersebut, lalu simpan.
4. Tunggu sampai status di Vercel menjadi **Valid Configuration**. Biasanya beberapa menit, paling lama 48 jam. HTTPS aktif otomatis.
5. Isi `NEXT_PUBLIC_SITE_URL` = `https://smpn1selopuro.sch.id` di **Settings → Environment Variables**, lalu buka **Deployments → ⋯ → Redeploy**. Langkah ini penting supaya sitemap, canonical, dan gambar share memakai domain resmi.

### A6. Pasang analytics (Umami)

1. Daftar di https://cloud.umami.is (ada paket gratis).
2. **Add website** → nama: SMPN 1 Selopuro, domain: `smpn1selopuro.sch.id` (atau alamat `*.vercel.app` kalau domain belum ada).
3. Salin **Website ID**, isi sebagai `NEXT_PUBLIC_UMAMI_WEBSITE_ID` di Vercel, lalu **Redeploy**.
4. Buka website dari HP, lalu cek dashboard Umami. Kunjungan akan muncul dalam ±1 menit. Klik tombol "Info SPMB" atau "Telepon", lalu cek tab **Events**.

### A7. Daftarkan ke Google & Dapodik

1. **Google Search Console** (https://search.google.com/search-console):
   - Pilih **Domain**, masukkan `smpn1selopuro.sch.id`, lalu tambahkan record **TXT** yang diberikan Google di panel DNS domain → **Verify**.
   - Menu **Sitemaps** → kirim `sitemap.xml`.
   - Data pencarian mulai terlihat 2–7 hari kemudian.
2. **Google Business Profile** (https://business.google.com): klaim atau perbarui profil sekolah di Google Maps, isi kolom **Website**. Pastikan nama, alamat, dan telepon **sama persis** dengan yang ada di website.
3. **Dapodik**: minta operator sekolah mengisi kolom **Website** (saat ini masih "Belum Terisi").

### A8. Cara update & kembali ke versi sebelumnya

- **Update:** ubah file → commit → `git push`. Vercel otomatis build dan mengganti versi online. Kalau build gagal, versi lama tetap online.
- **Coba dulu sebelum online:** buat branch baru (`git switch -c ubah-berita`), lalu push. Vercel membuat **Preview URL** khusus untuk dicek. Setelah oke, gabungkan ke `main`.
- **Rollback** (kalau versi baru bermasalah): Vercel → **Deployments**, pilih deploy lama yang baik → **⋯ → Promote to Production** (atau **Instant Rollback**). Website kembali dalam hitungan detik.

---

## B. Uji image Docker di komputer sendiri (opsional)

Membuktikan aplikasi siap dijalankan di server sendiri (Bagian C). Butuh Docker Desktop.

```bash
docker build -t smpn1selopuro .
docker run --rm -p 3000:3000 smpn1selopuro
# buka http://localhost:3000, hentikan dengan Ctrl+C
```

Variabel `NEXT_PUBLIC_*` dibaca saat **build**, jadi kirim lewat `--build-arg`:

```bash
docker build --build-arg NEXT_PUBLIC_SITE_URL=https://smpn1selopuro.sch.id -t smpn1selopuro .
```

---

## C. Fase 2: pindah ke VPS + Coolify

> **Status: kerangka.** Bagian ini ditulis lengkap (dengan perintah & screenshot) saat Fase 2 dimulai, lalu dicoba langsung sebelum dipakai.

Langkah garis besar:
1. Sewa VPS di Indonesia (minimal 2 vCPU, 4 GB RAM, Ubuntu LTS).
2. Amankan server: login SSH dengan key, matikan login password, aktifkan firewall, aktifkan update keamanan otomatis.
3. Pasang Coolify (satu perintah instalasi resmi) dan buat akun admin.
4. Buat database PostgreSQL di Coolify, lalu aktifkan backup terjadwal.
5. Hubungkan repo GitHub. Coolify memakai `Dockerfile` di repo ini. Isi variabel lingkungan dan build argument.
6. Jalankan migrasi database (Prisma).
7. Pindahkan domain dari Vercel ke VPS: turunkan TTL DNS dulu, ganti record, pastikan HTTPS aktif, baru matikan Vercel.
8. **Uji restore backup** sungguhan, jangan hanya mengandalkan bahwa backup "berjalan".
9. Pantau log aplikasi & penggunaan server lewat dashboard Coolify.
10. Checklist sebelum SPMB atau ujian dibuka: uji beban, backup terbaru, kontak darurat.

---

## D. Masalah umum & solusinya

| Gejala | Penyebab umum | Solusi |
|---|---|---|
| Build gagal di Vercel/CI | Test atau type-check gagal, salah ketik di `src/content/` | Buka log build, lihat baris merah pertama. Jalankan `npm run check` di komputer sendiri |
| CI merah di bagian E2E | Ada perubahan tampilan yang merusak alur | Unduh artifact **laporan-playwright** dari halaman Actions, buka `index.html`-nya |
| Domain "Invalid Configuration" | Record DNS salah atau belum menyebar | Cocokkan record DNS persis dengan yang diminta Vercel, tunggu hingga 48 jam |
| Gambar share di WhatsApp masih lama/salah | WhatsApp menyimpan cache pratinjau | Tunggu, atau bagikan dengan tambahan `?v=2` di akhir link |
| Link di sitemap masih `*.vercel.app` | `NEXT_PUBLIC_SITE_URL` belum diisi / belum redeploy | Isi variabelnya, lalu **Redeploy** |
| Umami tidak mencatat kunjungan | Website ID salah, belum redeploy, atau diblokir adblock | Cek ID, redeploy, coba dari HP tanpa adblock |
| Perubahan konten tidak muncul | Belum di-push, atau build gagal | Cek tab Deployments di Vercel |
