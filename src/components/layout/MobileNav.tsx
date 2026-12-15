"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { menu } from "@/content/navigasi";
import { trackAttrs } from "@/lib/analytics";

/** Menu untuk layar kecil (< 1024px): tombol hamburger + panel menu. */
export function MobileNav() {
  const [buka, setBuka] = useState(false);

  useEffect(() => {
    if (!buka) return;
    const tutupDenganEsc = (e: KeyboardEvent) => e.key === "Escape" && setBuka(false);
    document.addEventListener("keydown", tutupDenganEsc);
    return () => document.removeEventListener("keydown", tutupDenganEsc);
  }, [buka]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-expanded={buka}
        aria-controls="menu-mobile"
        aria-label={buka ? "Tutup menu" : "Buka menu"}
        onClick={() => setBuka((b) => !b)}
        className="inline-flex size-11 items-center justify-center rounded-full text-slate-700 hover:bg-slate-100"
      >
        {buka ? <X aria-hidden className="size-6" /> : <Menu aria-hidden className="size-6" />}
      </button>

      {buka && (
        <nav
          id="menu-mobile"
          aria-label="Menu utama"
          className="absolute inset-x-0 top-16 border-b border-slate-200 bg-white shadow-xl"
        >
          <ul className="mx-auto flex max-w-6xl flex-col gap-1 px-5 py-4 sm:px-8">
            {menu.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setBuka(false)}
                  className="flex min-h-12 items-center rounded-xl px-4 text-lg font-medium text-slate-700 hover:bg-slate-100"
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li className="pt-2">
              <a
                href="#spmb"
                onClick={() => setBuka(false)}
                className="flex min-h-12 items-center justify-center rounded-full bg-aksen-400 font-semibold text-brand-950"
                {...trackAttrs("klik_spmb", { lokasi: "menu-mobile" })}
              >
                Info SPMB
              </a>
            </li>
          </ul>
        </nav>
      )}
    </div>
  );
}
