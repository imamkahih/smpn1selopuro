import { Award, GraduationCap, ShieldCheck, Users, Trees } from "lucide-react";
import { sekolah } from "@/content/sekolah";
import { formatAngka, formatPersen } from "@/lib/format";
import { Section, SectionHeading, cx } from "@/components/ui";

/** Bento grid berisi keunggulan yang diambil dari data resmi Dapodik. */
export function Keunggulan() {
  const s = sekolah.statistik;
  const hektare = (sekolah.sarana.luasTanahM2 / 10000).toLocaleString("id-ID", { maximumFractionDigits: 1 });

  const kartu = [
    {
      ikon: Award,
      angka: sekolah.akreditasi,
      judul: `Terakreditasi ${sekolah.akreditasi}`,
      isi: "Sekolah meraih peringkat akreditasi tertinggi, tanda mutu pendidikan yang sudah dinilai secara resmi.",
      kelas: "sm:col-span-2 lg:col-span-1 lg:row-span-2 bg-brand-900 text-white",
      gelap: true,
    },
    {
      ikon: GraduationCap,
      angka: formatPersen(s.persenGuruKualifikasi),
      judul: "Guru berkualifikasi",
      isi: "Seluruh guru memenuhi kualifikasi akademik yang dipersyaratkan.",
    },
    {
      ikon: ShieldCheck,
      angka: formatPersen(s.persenGuruSertifikasi),
      judul: "Guru bersertifikat pendidik",
      isi: "Hampir semua guru sudah tersertifikasi sebagai pendidik profesional.",
    },
    {
      ikon: Users,
      angka: `1 : ${formatAngka(s.rasioSiswaGuru)}`,
      judul: "Rasio guru dan siswa",
      isi: `Rata-rata satu guru untuk ${s.rasioSiswaGuru} siswa, sehingga setiap anak lebih terperhatikan.`,
    },
    {
      ikon: Trees,
      angka: `${hektare} ha`,
      judul: "Lingkungan luas",
      isi: `Lahan sekolah seluas ${formatAngka(sekolah.sarana.luasTanahM2)} m² untuk belajar dan beraktivitas.`,
    },
  ];

  return (
    <Section id="keunggulan">
      <SectionHeading
        id="keunggulan"
        eyebrow="Keunggulan"
        judul={`Kenapa memilih ${sekolah.namaPendek}?`}
        deskripsi="Fakta dari data resmi Kemendikdasmen, bukan sekadar janji."
      />

      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:grid-rows-2">
        {kartu.map(({ ikon: Ikon, angka, judul, isi, kelas, gelap }) => (
          <li
            key={judul}
            className={cx(
              "reveal flex flex-col rounded-[2rem] border p-6 sm:p-8",
              gelap ? "border-transparent" : "border-slate-200 bg-white",
              kelas,
            )}
          >
            <span
              className={cx(
                "flex size-12 items-center justify-center rounded-2xl",
                gelap ? "bg-aksen-400 text-brand-950" : "bg-brand-50 text-brand-700",
              )}
            >
              <Ikon aria-hidden className="size-6" />
            </span>
            <p
              className={cx(
                "mt-6 font-extrabold tracking-tight",
                gelap ? "text-8xl leading-none text-white lg:mt-auto lg:text-9xl" : "text-3xl text-brand-900",
              )}
            >
              {angka}
            </p>
            <h3 className={cx("mt-2 text-lg font-bold", gelap ? "text-aksen-300" : "text-slate-900")}>{judul}</h3>
            <p className={cx("mt-2 leading-relaxed", gelap ? "text-brand-100 sm:text-lg" : "text-slate-600")}>{isi}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
