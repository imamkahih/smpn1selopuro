import { describe, expect, test } from "vitest";
import {
  alamatLengkap,
  formatAngka,
  formatPersen,
  formatTanggal,
  keInternasional,
  mapsEmbed,
  mapsLink,
  telLink,
  waLink,
} from "@/lib/format";

describe("format angka & tanggal (gaya Indonesia)", () => {
  test("angka memakai titik sebagai pemisah ribuan", () => {
    expect(formatAngka(12260)).toBe("12.260");
    expect(formatAngka(36)).toBe("36");
  });

  test("persen memakai koma desimal", () => {
    expect(formatPersen(94.44)).toBe("94,44%");
    expect(formatPersen(100)).toBe("100%");
  });

  test("tanggal ditulis lengkap dalam bahasa Indonesia", () => {
    expect(formatTanggal("2026-12-15")).toBe("15 Desember 2026");
    expect(formatTanggal("2027-01-01")).toBe("1 Januari 2027");
  });
});

describe("nomor telepon & WhatsApp", () => {
  test.each([
    ["0342691756", "62342691756"],
    ["0812-3456-7890", "6281234567890"],
    ["+62 812 3456 7890", "6281234567890"],
    ["6281234567890", "6281234567890"],
  ])("%s → %s", (masuk, keluar) => {
    expect(keInternasional(masuk)).toBe(keluar);
  });

  test("tautan telepon memakai format internasional", () => {
    expect(telLink("0342691756")).toBe("tel:+62342691756");
  });

  test("tautan WhatsApp tanpa dan dengan pesan pembuka", () => {
    expect(waLink("081234567890")).toBe("https://wa.me/6281234567890");
    expect(waLink("081234567890", "Halo sekolah")).toBe("https://wa.me/6281234567890?text=Halo%20sekolah");
  });
});

describe("peta", () => {
  test("tautan & embed Google Maps memakai koordinat", () => {
    expect(mapsLink(-8.1316, 112.2975)).toBe("https://www.google.com/maps/search/?api=1&query=-8.1316,112.2975");
    expect(mapsEmbed(-8.1316, 112.2975)).toContain("q=-8.1316,112.2975");
    expect(mapsEmbed(-8.1316, 112.2975)).toContain("output=embed");
  });
});

describe("alamat", () => {
  const dasar = {
    jalan: null,
    desa: "Jatitengah",
    kecamatan: "Selopuro",
    kabupaten: "Blitar",
    provinsi: "Jawa Timur",
    kodePos: null,
  };

  test("bagian yang kosong tidak ditampilkan", () => {
    expect(alamatLengkap(dasar)).toBe("Ds. Jatitengah, Kec. Selopuro, Kab. Blitar, Jawa Timur");
  });

  test("jalan & kode pos ikut tampil kalau sudah diisi", () => {
    expect(alamatLengkap({ ...dasar, jalan: "Jl. Contoh No. 1", kodePos: "66100" })).toBe(
      "Jl. Contoh No. 1, Ds. Jatitengah, Kec. Selopuro, Kab. Blitar, Jawa Timur 66100",
    );
  });
});
