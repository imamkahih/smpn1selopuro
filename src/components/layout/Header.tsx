import { menu } from "@/content/navigasi";
import { trackAttrs } from "@/lib/analytics";
import { Container, TombolLink } from "@/components/ui";
import { Logo } from "./Logo";
import { MobileNav } from "./MobileNav";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/80 backdrop-blur-md supports-[backdrop-filter]:bg-white/70">
      <Container className="flex h-16 items-center justify-between gap-6">
        <a href="#beranda" aria-label="Kembali ke atas, beranda" className="rounded-lg">
          <Logo />
        </a>

        <nav aria-label="Menu utama" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {menu.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="rounded-full px-3.5 py-2 text-[15px] font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <TombolLink href="#spmb" varian="aksen" className="max-sm:hidden" {...trackAttrs("klik_spmb", { lokasi: "header" })}>
            Info SPMB
          </TombolLink>
          <MobileNav />
        </div>
      </Container>
    </header>
  );
}
