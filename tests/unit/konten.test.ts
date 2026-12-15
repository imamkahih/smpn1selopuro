/**
 * Pemeriksaan data. Menangkap salah ketik saat data sekolah diperbarui,
 * misalnya nomor telepon tampilan berbeda dengan nomor tautannya.
 */
import { describe, expect, test } from "vitest";
import { sekolah } from "@/content/sekolah";
import { berita, ekstrakurikuler, galeri, prestasi } from "@/content/konten";
import { spmb } from "@/content/spmb";

describe("data sekolah", () => {
  test("NPSN terdiri dari 8 digit", () => {
    expect(sekolah.npsn).toMatch(/^\d{8}$/);
  });

  test("nomor telepon tampilan sama dengan nomor tautan", () => {
    expect(sekolah.kontak.teleponTampil.replace(/\D/g, "")).toBe(sekolah.kontak.telepon);
  });

  test("email berformat benar", () => {
    expect(sekolah.kontak.email).toMatch(/^[^@\s]+@[^@\s]+\.[^@\s]+$/);
  });

  test("nomor WhatsApp (kalau diisi) berformat 62xxxxxxxxxx", () => {
    if (sekolah.kontak.whatsapp) expect(sekolah.kontak.whatsapp).toMatch(/^62\d{8,13}$/);
  });

  test("koordinat berada di wilayah Kabupaten Blitar", () => {
    expect(sekolah.koordinat.lintang).toBeGreaterThan(-8.4);
    expect(sekolah.koordinat.lintang).toBeLessThan(-7.9);
    expect(sekolah.koordinat.bujur).toBeGreaterThan(111.9);
    expect(sekolah.koordinat.bujur).toBeLessThan(112.6);
  });

  test("statistik berisi bilangan bulat positif", () => {
    const { guru, siswaLakiLaki, siswaPerempuan, rombel, ruangKelas } = sekolah.statistik;
    for (const n of [guru, siswaLakiLaki, siswaPerempuan, rombel, ruangKelas]) {
      expect(Number.isInteger(n) && n > 0).toBe(true);
    }
  });

  test("persentase guru berada di antara 0 dan 100", () => {
    const { persenGuruKualifikasi, persenGuruSertifikasi, persenGuruPns } = sekolah.statistik;
    for (const p of [persenGuruKualifikasi, persenGuruSertifikasi, persenGuruPns]) {
      expect(p).toBeGreaterThanOrEqual(0);
      expect(p).toBeLessThanOrEqual(100);
    }
  });

  test("berkas foto/logo (kalau diisi) berada di folder /images/", () => {
    for (const path of [sekolah.logo, sekolah.kepalaSekolah.foto]) {
      if (path) expect(path).toMatch(/^\/images\//);
    }
  });

  test("tautan media sosial memakai https", () => {
    for (const m of sekolah.mediaSosial) expect(m.url).toMatch(/^https:\/\//);
  });
});

describe("konten", () => {
  test("setiap foto galeri punya teks alternatif (alt)", () => {
    for (const f of galeri.items) expect(f.alt.trim().length).toBeGreaterThan(0);
  });

  test("tanggal berita berformat YYYY-MM-DD", () => {
    for (const b of berita.items) expect(b.tanggal).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });

  test("nama ekstrakurikuler & judul prestasi tidak ada yang kembar", () => {
    const nama = ekstrakurikuler.items.map((e) => e.nama);
    expect(new Set(nama).size).toBe(nama.length);
    const judul = prestasi.items.map((p) => p.judul);
    expect(new Set(judul).size).toBe(judul.length);
  });

  test("tahun ajaran SPMB berformat YYYY/YYYY berurutan", () => {
    const [a, b] = spmb.tahunAjaran.split("/").map(Number);
    expect(b - a).toBe(1);
  });
});
