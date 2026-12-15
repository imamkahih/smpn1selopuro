import type { MiddleSchool, WithContext } from "schema-dts";
import type { Sekolah } from "@/content/sekolah";
import { keInternasional } from "@/lib/format";

/**
 * Alamat utama situs, dipakai untuk canonical URL, sitemap, dan Open Graph.
 * Urutan: NEXT_PUBLIC_SITE_URL (domain resmi) → domain produksi Vercel → localhost.
 */
export function getSiteUrl(env: Record<string, string | undefined> = process.env): string {
  if (env.NEXT_PUBLIC_SITE_URL) return env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");
  if (env.VERCEL_PROJECT_PRODUCTION_URL) return `https://${env.VERCEL_PROJECT_PRODUCTION_URL}`;
  return "http://localhost:3000";
}

/** Data terstruktur (schema.org) supaya Google mengenali situs ini sebagai sekolah. */
export function sekolahJsonLd(s: Sekolah, siteUrl: string): WithContext<MiddleSchool> {
  const sameAs = [...s.mediaSosial.map((m) => m.url), s.sumberData];

  return {
    "@context": "https://schema.org",
    "@type": "MiddleSchool",
    "@id": `${siteUrl}/#sekolah`,
    name: s.nama,
    alternateName: [...s.namaAlternatif],
    description: s.deskripsi,
    url: siteUrl,
    ...(s.logo ? { logo: `${siteUrl}${s.logo}` } : {}),
    image: `${siteUrl}/opengraph-image`,
    telephone: `+${keInternasional(s.kontak.telepon)}`,
    email: s.kontak.email,
    address: {
      "@type": "PostalAddress",
      ...(s.alamat.jalan ? { streetAddress: s.alamat.jalan } : {}),
      addressLocality: `${s.alamat.desa}, ${s.alamat.kecamatan}`,
      addressRegion: `${s.alamat.kabupaten}, ${s.alamat.provinsi}`,
      ...(s.alamat.kodePos ? { postalCode: s.alamat.kodePos } : {}),
      addressCountry: "ID",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: s.koordinat.lintang,
      longitude: s.koordinat.bujur,
    },
    identifier: {
      "@type": "PropertyValue",
      propertyID: "NPSN",
      value: s.npsn,
    },
    sameAs,
  };
}

/** Ubah JSON-LD ke string yang aman disisipkan ke <script> (mencegah XSS lewat "<"). */
export function serializeJsonLd(data: object): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
