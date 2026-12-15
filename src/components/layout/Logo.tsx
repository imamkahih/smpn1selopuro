import Image from "next/image";
import { sekolah } from "@/content/sekolah";
import { cx } from "@/components/ui";

/**
 * Logo sekolah. Selama `sekolah.logo` belum diisi, dipakai monogram sementara
 * (perisai bertuliskan "1"), bukan logo resmi sekolah.
 */
export function Logo({ terang = false }: { terang?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      {sekolah.logo ? (
        <Image src={sekolah.logo} alt="" width={40} height={40} className="size-10" />
      ) : (
        <svg aria-hidden viewBox="0 0 40 40" className="size-10 shrink-0">
          <path d="M20 2 36 8v12c0 9.5-6.8 16.2-16 18C10.8 36.2 4 29.5 4 20V8z" className="fill-brand-700" />
          <path d="M20 6.5 32 11v9c0 7.2-5 12.4-12 13.9C13 32.4 8 27.2 8 20v-9z" className="fill-brand-900" />
          <text x="20" y="27" textAnchor="middle" className="fill-aksen-400 text-[17px] font-extrabold">
            1
          </text>
        </svg>
      )}
      <span className="leading-tight">
        <span className={cx("block text-[15px] font-extrabold", terang ? "text-white" : "text-slate-900")}>
          {sekolah.namaPendek}
        </span>
        <span className={cx("block text-xs font-medium", terang ? "text-brand-200" : "text-slate-500")}>
          Kab. {sekolah.alamat.kabupaten}
        </span>
      </span>
    </span>
  );
}
