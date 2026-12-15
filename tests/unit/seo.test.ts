import { describe, expect, test } from "vitest";
import { sekolah } from "@/content/sekolah";
import { getSiteUrl, sekolahJsonLd, serializeJsonLd } from "@/lib/seo";

describe("getSiteUrl", () => {
  test("memakai NEXT_PUBLIC_SITE_URL (tanpa garis miring di akhir)", () => {
    expect(getSiteUrl({ NEXT_PUBLIC_SITE_URL: "https://smpn1selopuro.sch.id/" })).toBe("https://smpn1selopuro.sch.id");
  });

  test("memakai domain produksi Vercel kalau domain resmi belum diisi", () => {
    expect(getSiteUrl({ VERCEL_PROJECT_PRODUCTION_URL: "smpn1selopuro.vercel.app" })).toBe(
      "https://smpn1selopuro.vercel.app",
    );
  });

  test("jatuh ke localhost saat pengembangan", () => {
    expect(getSiteUrl({})).toBe("http://localhost:3000");
  });
});

describe("JSON-LD sekolah", () => {
  // Dibaca sebagai objek biasa: yang diuji adalah isi JSON yang dikirim ke Google
  const ld = JSON.parse(JSON.stringify(sekolahJsonLd(sekolah, "https://contoh.sch.id"))) as Record<string, unknown>;

  test("bertipe MiddleSchool dengan nama, telepon, dan email resmi", () => {
    expect(ld["@type"]).toBe("MiddleSchool");
    expect(ld.name).toBe("UPT SMP Negeri 1 Selopuro");
    expect(ld.telephone).toBe("+62342691756");
    expect(ld.email).toBe(sekolah.kontak.email);
    expect(ld.url).toBe("https://contoh.sch.id");
  });

  test("memuat NPSN dan koordinat", () => {
    expect(ld.identifier).toMatchObject({ propertyID: "NPSN", value: "20514418" });
    expect(ld.geo).toMatchObject({ latitude: -8.1316, longitude: 112.2975 });
  });

  test("tidak memuat field kosong (jalan/kode pos/logo belum diisi)", () => {
    const alamat = ld.address as Record<string, unknown>;
    if (!sekolah.alamat.jalan) expect(alamat).not.toHaveProperty("streetAddress");
    if (!sekolah.alamat.kodePos) expect(alamat).not.toHaveProperty("postalCode");
    if (!sekolah.logo) expect(ld).not.toHaveProperty("logo");
  });

  test("menautkan ke profil resmi di Sekolah Kita", () => {
    expect(ld.sameAs).toContain(sekolah.sumberData);
  });
});

describe("serializeJsonLd", () => {
  test("karakter < di-escape supaya tidak bisa menutup tag <script>", () => {
    const hasil = serializeJsonLd({ nama: "</script><script>alert(1)</script>" });
    expect(hasil).not.toContain("<");
    expect(JSON.parse(hasil)).toEqual({ nama: "</script><script>alert(1)</script>" });
  });
});
