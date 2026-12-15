import { describe, expect, test } from "vitest";
import { getUmamiConfig, trackAttrs } from "@/lib/analytics";

describe("trackAttrs", () => {
  test("menghasilkan atribut data-umami-event", () => {
    expect(trackAttrs("klik_spmb")).toEqual({ "data-umami-event": "klik_spmb" });
  });

  test("data tambahan menjadi atribut data-umami-event-*", () => {
    expect(trackAttrs("klik_telepon", { lokasi: "footer", urutan: 2 })).toEqual({
      "data-umami-event": "klik_telepon",
      "data-umami-event-lokasi": "footer",
      "data-umami-event-urutan": "2",
    });
  });
});

describe("getUmamiConfig", () => {
  test("tidak aktif saat development (kunjungan developer tidak dihitung)", () => {
    expect(getUmamiConfig({ NODE_ENV: "development", NEXT_PUBLIC_UMAMI_WEBSITE_ID: "abc" })).toBeNull();
  });

  test("tidak aktif kalau ID website belum diisi", () => {
    expect(getUmamiConfig({ NODE_ENV: "production" })).toBeNull();
  });

  test("memakai Umami Cloud secara bawaan", () => {
    expect(getUmamiConfig({ NODE_ENV: "production", NEXT_PUBLIC_UMAMI_WEBSITE_ID: "abc" })).toEqual({
      websiteId: "abc",
      src: "https://cloud.umami.is/script.js",
    });
  });

  test("bisa diarahkan ke Umami yang di-host sendiri", () => {
    expect(
      getUmamiConfig({
        NODE_ENV: "production",
        NEXT_PUBLIC_UMAMI_WEBSITE_ID: "abc",
        NEXT_PUBLIC_UMAMI_SRC: "https://analytics.sekolah.sch.id/script.js",
      })?.src,
    ).toBe("https://analytics.sekolah.sch.id/script.js");
  });
});
