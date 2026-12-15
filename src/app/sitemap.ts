import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/seo";

/** /sitemap.xml: daftar halaman untuk Google. Tambahkan halaman baru di sini (Fase 2). */
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: `${getSiteUrl()}/`, changeFrequency: "weekly", priority: 1 }];
}
