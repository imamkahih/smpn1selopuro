import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/seo";

/** /robots.txt: izinkan semua mesin pencari & tunjukkan lokasi sitemap. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${getSiteUrl()}/sitemap.xml`,
  };
}
