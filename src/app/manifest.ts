import type { MetadataRoute } from "next";
import { sekolah } from "@/content/sekolah";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: sekolah.nama,
    short_name: sekolah.namaPendek,
    description: sekolah.deskripsi,
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#1e3a8a",
    lang: "id",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
