import Image from "next/image";
import { galeri } from "@/content/konten";
import { FotoPlaceholder, Section, SectionHeading, cx } from "@/components/ui";

export function Galeri() {
  return (
    <Section id="galeri" className="bg-slate-50">
      <SectionHeading id="galeri" eyebrow="Galeri" judul="Suasana sekolah" contoh={galeri.contoh} />
      <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {galeri.items.map((f, i) => {
          // Di layar lebar, foto ke-1 & ke-4 dibuat besar (2×2) sehingga 6 foto
          // membentuk mosaik rapi 4 kolom × 3 baris tanpa celah.
          const besar = i === 0 || i === 3;
          const kelas = cx("reveal", besar && "lg:col-span-2 lg:row-span-2");
          return (
            <li key={i} className={kelas}>
              {f.src ? (
                <Image
                  src={f.src}
                  alt={f.alt}
                  width={800}
                  height={800}
                  sizes={besar ? "(min-width: 1024px) 50vw, 50vw" : "(min-width: 1024px) 25vw, 50vw"}
                  className="aspect-square h-full w-full rounded-3xl object-cover"
                />
              ) : (
                <FotoPlaceholder label={f.alt} className="aspect-square h-full" />
              )}
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
