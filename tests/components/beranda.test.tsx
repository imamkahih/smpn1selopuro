import { describe, expect, test } from "vitest";
import { render, screen, within } from "@testing-library/react";
import Beranda from "@/app/page";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { menu } from "@/content/navigasi";
import { sekolah } from "@/content/sekolah";
import { berita, ekstrakurikuler, galeri, prestasi } from "@/content/konten";

function renderHalaman() {
  return render(
    <>
      <Header />
      <main>
        <Beranda />
      </main>
      <Footer />
    </>,
  );
}

describe("landing page", () => {
  test("hanya ada satu <h1> berisi nama resmi sekolah (penting untuk SEO)", () => {
    renderHalaman();
    const h1 = screen.getAllByRole("heading", { level: 1 });
    expect(h1).toHaveLength(1);
    expect(h1[0].textContent?.replace(/ /g, " ")).toBe(sekolah.nama);
  });

  test("setiap menu navigasi mengarah ke section yang benar-benar ada", () => {
    const { container } = renderHalaman();
    for (const item of [...menu, { href: "#spmb" }, { href: "#beranda" }]) {
      expect(container.querySelector(item.href), `section ${item.href} tidak ditemukan`).not.toBeNull();
    }
  });

  test("setiap section punya judul <h2> yang terhubung lewat aria-labelledby", () => {
    const { container } = renderHalaman();
    const sections = container.querySelectorAll("main section");
    expect(sections.length).toBeGreaterThanOrEqual(9);
    sections.forEach((s) => {
      const id = s.getAttribute("aria-labelledby");
      expect(id, `section #${s.id} tanpa aria-labelledby`).toBeTruthy();
      expect(container.querySelector(`#${id}`)?.tagName).toMatch(/^H[12]$/);
    });
  });

  test("statistik dari Dapodik tampil dengan format Indonesia", () => {
    renderHalaman();
    const s = sekolah.statistik;
    const statistik = screen.getByText("Siswa aktif").closest("dl")!;
    expect(within(statistik).getByText(String(s.siswaLakiLaki + s.siswaPerempuan))).toBeInTheDocument();
    expect(within(statistik).getByText(String(s.guru))).toBeInTheDocument();
    expect(screen.getByText("94,44%")).toBeInTheDocument();
    expect(screen.getByText("12.260 m²")).toBeInTheDocument();
  });

  test("label 'Contoh tampilan' muncul sesuai jumlah bagian yang masih contoh", () => {
    renderHalaman();
    const jumlahContoh =
      [ekstrakurikuler, prestasi, berita, galeri].filter((k) => k.contoh).length +
      (sekolah.kepalaSekolah.sambutan ? 0 : 1) +
      (sekolah.visi ? 0 : 1);
    expect(screen.queryAllByText(/Contoh tampilan/)).toHaveLength(jumlahContoh);
  });

  test("semua gambar & placeholder foto punya teks alternatif", () => {
    const { container } = renderHalaman();
    container.querySelectorAll("img").forEach((img) => expect(img).toHaveAttribute("alt"));
    container.querySelectorAll('[role="img"]').forEach((el) => expect(el).toHaveAccessibleName());
  });

  test("tautan ke situs luar dibuka di tab baru dengan rel=noopener", () => {
    const { container } = renderHalaman();
    container.querySelectorAll('a[href^="http"]').forEach((a) => {
      expect(a).toHaveAttribute("target", "_blank");
      expect(a.getAttribute("rel")).toContain("noopener");
    });
  });

  test("tombol SPMB, telepon, dan email dilacak analytics", () => {
    const { container } = renderHalaman();
    expect(container.querySelectorAll('[data-umami-event="klik_spmb"]').length).toBeGreaterThan(0);
    expect(container.querySelectorAll('[data-umami-event="klik_telepon"]').length).toBeGreaterThan(0);
    expect(container.querySelectorAll('[data-umami-event="klik_email"]').length).toBeGreaterThan(0);
  });
});
