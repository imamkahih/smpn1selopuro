import { School, FlaskConical, Library, Wifi, LandPlot, Sun } from "lucide-react";
import { sekolah } from "@/content/sekolah";
import { formatAngka } from "@/lib/format";
import { FotoPlaceholder, Section, SectionHeading } from "@/components/ui";

export function Fasilitas() {
  const s = sekolah.statistik;

  const daftar = [
    { ikon: School, nilai: formatAngka(s.ruangKelas), label: "Ruang kelas" },
    { ikon: FlaskConical, nilai: formatAngka(s.laboratorium), label: "Laboratorium" },
    { ikon: Library, nilai: formatAngka(s.perpustakaan), label: "Perpustakaan" },
    { ikon: Wifi, nilai: sekolah.sarana.internet, label: "Akses internet" },
    { ikon: LandPlot, nilai: `${formatAngka(sekolah.sarana.luasTanahM2)} m²`, label: "Luas lahan" },
    { ikon: Sun, nilai: "Pagi", label: "5 hari sekolah" },
  ];

  return (
    <Section id="fasilitas" className="bg-slate-50">
      <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
        <div>
          <SectionHeading
            id="fasilitas"
            eyebrow="Fasilitas"
            judul="Sarana belajar yang lengkap"
            deskripsi="Ruang dan perlengkapan yang mendukung kegiatan belajar di kelas, praktik di laboratorium, dan membaca di perpustakaan."
          />
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3">
            {daftar.map(({ ikon: Ikon, nilai, label }) => (
              <li key={label} className="reveal rounded-3xl border border-slate-200 bg-white p-5">
                <Ikon aria-hidden className="size-6 text-brand-600" />
                <p className="mt-4 text-xl font-extrabold tracking-tight text-slate-900">{nilai}</p>
                <p className="text-sm text-slate-500">{label}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-4">
          <FotoPlaceholder label="Foto ruang kelas" className="reveal aspect-[3/4]" />
          <div className="grid gap-3 sm:gap-4">
            <FotoPlaceholder label="Foto laboratorium" className="reveal aspect-square" />
            <FotoPlaceholder label="Foto perpustakaan" className="reveal aspect-square" />
          </div>
        </div>
      </div>
    </Section>
  );
}
