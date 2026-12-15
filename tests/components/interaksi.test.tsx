import { describe, expect, test } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MobileNav } from "@/components/layout/MobileNav";
import { Kontak } from "@/components/sections/Kontak";
import { WhatsappMengambang } from "@/components/layout/WhatsappMengambang";
import { sekolah } from "@/content/sekolah";

describe("menu HP", () => {
  test("terbuka saat tombol ditekan dan tertutup dengan tombol Esc", async () => {
    const user = userEvent.setup();
    render(<MobileNav />);

    const tombol = screen.getByRole("button", { name: "Buka menu" });
    expect(tombol).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryByRole("navigation")).toBeNull();

    await user.click(tombol);
    expect(screen.getByRole("button", { name: "Tutup menu" })).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("link", { name: "Kontak" })).toHaveAttribute("href", "#kontak");

    await user.keyboard("{Escape}");
    expect(screen.queryByRole("navigation")).toBeNull();
  });

  test("tertutup otomatis setelah salah satu menu dipilih", async () => {
    const user = userEvent.setup();
    render(<MobileNav />);
    await user.click(screen.getByRole("button", { name: "Buka menu" }));
    await user.click(screen.getByRole("link", { name: "Profil" }));
    expect(screen.queryByRole("navigation")).toBeNull();
  });
});

describe("kontak & peta", () => {
  test("tautan telepon dan email benar", () => {
    render(<Kontak />);
    expect(screen.getByRole("link", { name: /Telepon/ })).toHaveAttribute("href", "tel:+62342691756");
    expect(screen.getByRole("link", { name: /Email/ })).toHaveAttribute("href", `mailto:${sekolah.kontak.email}`);
  });

  test("peta Google Maps baru dimuat setelah tombol 'Tampilkan peta' ditekan", async () => {
    const user = userEvent.setup();
    const { container } = render(<Kontak />);
    expect(container.querySelector("iframe")).toBeNull();

    await user.click(screen.getByRole("button", { name: "Tampilkan peta" }));
    const iframe = container.querySelector("iframe");
    expect(iframe).not.toBeNull();
    expect(iframe).toHaveAttribute("title", `Peta lokasi ${sekolah.nama}`);
  });

  test("tombol WhatsApp hanya muncul kalau nomor WA sudah diisi", () => {
    const { container } = render(<WhatsappMengambang />);
    if (sekolah.kontak.whatsapp) {
      expect(screen.getByRole("link", { name: "Chat WhatsApp sekolah" })).toBeInTheDocument();
    } else {
      expect(container).toBeEmptyDOMElement();
    }
  });
});
