import { Hero } from "@/components/sections/Hero";
import { Profil } from "@/components/sections/Profil";
import { Keunggulan } from "@/components/sections/Keunggulan";
import { Fasilitas } from "@/components/sections/Fasilitas";
import { Ekstrakurikuler, Prestasi } from "@/components/sections/Kegiatan";
import { Berita } from "@/components/sections/Berita";
import { Galeri } from "@/components/sections/Galeri";
import { Spmb } from "@/components/sections/Spmb";
import { Kontak } from "@/components/sections/Kontak";

/** Landing page. Urutan section di sini = urutan tampil di halaman. */
export default function Beranda() {
  return (
    <>
      <Hero />
      <Profil />
      <Keunggulan />
      <Fasilitas />
      <Ekstrakurikuler />
      <Prestasi />
      <Berita />
      <Galeri />
      <Spmb />
      <Kontak />
    </>
  );
}
