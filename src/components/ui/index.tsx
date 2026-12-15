import type { ComponentProps, ReactNode } from "react";
import { Camera } from "lucide-react";

export function cx(...kelas: (string | false | null | undefined)[]): string {
  return kelas.filter(Boolean).join(" ");
}

export function Container({ className, ...props }: ComponentProps<"div">) {
  return <div className={cx("mx-auto w-full max-w-6xl px-5 sm:px-8", className)} {...props} />;
}

/** Bungkus setiap section: id untuk anchor menu, satu <h2> sebagai judul. */
export function Section({
  id,
  className,
  children,
}: {
  id: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-judul`} className={cx("py-20 sm:py-24", className)}>
      <Container>{children}</Container>
    </section>
  );
}

export function SectionHeading({
  id,
  eyebrow,
  judul,
  deskripsi,
  contoh = false,
  tengah = false,
  gelap = false,
}: {
  id: string;
  eyebrow: string;
  judul: string;
  deskripsi?: string;
  contoh?: boolean;
  tengah?: boolean;
  gelap?: boolean;
}) {
  return (
    <div className={cx("reveal mb-12 max-w-2xl", tengah && "mx-auto text-center")}>
      <p
        className={cx(
          "mb-3 text-sm font-semibold tracking-wide uppercase",
          gelap ? "text-aksen-300" : "text-brand-600",
        )}
      >
        {eyebrow}
      </p>
      <h2
        id={`${id}-judul`}
        className={cx(
          "text-3xl font-extrabold tracking-tight text-balance sm:text-4xl",
          gelap ? "text-white" : "text-slate-900",
        )}
      >
        {judul}
      </h2>
      {deskripsi && (
        <p className={cx("mt-4 text-lg text-pretty", gelap ? "text-brand-100" : "text-slate-600")}>{deskripsi}</p>
      )}
      {contoh && (
        <div className={cx("mt-4", tengah && "flex justify-center")}>
          <ContohBadge />
        </div>
      )}
    </div>
  );
}

/** Penanda bahwa isi bagian ini masih contoh tampilan, belum data asli sekolah. */
export function ContohBadge() {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-dashed border-amber-500 bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-900">
      Contoh tampilan · data asli menyusul
    </span>
  );
}

const varianTombol = {
  utama: "bg-brand-700 text-white shadow-lg shadow-brand-700/25 hover:bg-brand-800",
  aksen: "bg-aksen-400 text-brand-950 shadow-lg shadow-aksen-500/25 hover:bg-aksen-300",
  garis: "border border-slate-300 bg-white text-slate-800 hover:border-brand-300 hover:bg-brand-50",
  terang: "border border-white/30 bg-white/10 text-white hover:bg-white/20",
} as const;

/** Tombol berbentuk tautan. Tinggi minimal 44px supaya mudah disentuh di HP. */
export function TombolLink({
  varian = "utama",
  className,
  ...props
}: ComponentProps<"a"> & { varian?: keyof typeof varianTombol }) {
  return (
    <a
      className={cx(
        "inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-6 py-2.5 text-base font-semibold transition-colors",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500",
        varianTombol[varian],
        className,
      )}
      {...props}
    />
  );
}

/** Tempat foto. Selama foto asli belum ada, tampil kotak bergaris dengan label. */
export function FotoPlaceholder({ label, className }: { label: string; className?: string }) {
  return (
    <div
      role="img"
      aria-label={`${label} (foto belum tersedia)`}
      className={cx(
        "pola-titik flex flex-col items-center justify-center gap-2 rounded-3xl border border-brand-100 bg-brand-50 text-center text-brand-800/70",
        className,
      )}
    >
      <Camera aria-hidden className="size-7" strokeWidth={1.5} />
      <span className="px-4 text-sm font-medium">{label}</span>
    </div>
  );
}
