import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test.describe("landing page", () => {
  test("terbuka tanpa error dan berisi informasi utama sekolah", async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => m.type() === "error" && errors.push(m.text()));

    await page.goto("/");
    await expect(page).toHaveTitle(/UPT SMP Negeri 1 Selopuro/);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(/UPT\s+SMP Negeri 1 Selopuro/);
    await expect(page.getByText("20514418").first()).toBeVisible();
    expect(errors).toEqual([]);
  });

  test("meta SEO dan data terstruktur (JSON-LD) terpasang", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("html")).toHaveAttribute("lang", "id");
    await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", /Selopuro/);
    await expect(page.locator('link[rel="canonical"]')).toHaveCount(1);
    await expect(page.locator('meta[property="og:image"]')).toHaveCount(1);

    const ld = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent()) ?? "{}");
    expect(ld["@type"]).toBe("MiddleSchool");
    expect(ld.identifier.value).toBe("20514418");
  });

  test("robots.txt, sitemap.xml, dan gambar share tersedia", async ({ request }) => {
    const robots = await request.get("/robots.txt");
    expect(await robots.text()).toContain("Sitemap:");
    const sitemap = await request.get("/sitemap.xml");
    expect(await sitemap.text()).toContain("<urlset");
    const og = await request.get("/opengraph-image");
    expect(og.headers()["content-type"]).toContain("image/png");
  });

  test("tidak ada pelanggaran aksesibilitas yang serius", async ({ page }) => {
    await page.goto("/");
    const hasil = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa"]).analyze();
    const serius = hasil.violations.filter((v) => v.impact === "serious" || v.impact === "critical");
    expect(serius.map((v) => `${v.id}: ${v.help}`)).toEqual([]);
  });

  test("halaman tidak melebar ke samping (tidak ada scroll horizontal)", async ({ page }) => {
    await page.goto("/");
    const lebar = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(lebar).toBeLessThanOrEqual(0);
  });

  test("tombol Info SPMB membawa ke bagian SPMB", async ({ page, isMobile }) => {
    await page.goto("/");
    if (isMobile) {
      await page.getByRole("button", { name: "Buka menu" }).click();
      await page.locator("#menu-mobile").getByRole("link", { name: "Info SPMB" }).click();
    } else {
      await page.getByRole("banner").getByRole("link", { name: "Info SPMB" }).click();
    }
    await expect(page).toHaveURL(/#spmb$/);
    await expect(page.getByRole("heading", { name: /SPMB Tahun Ajaran/ })).toBeInViewport();
  });

  test("peta dimuat hanya setelah diminta", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("iframe")).toHaveCount(0);
    await page.getByRole("button", { name: "Tampilkan peta" }).click();
    await expect(page.locator("iframe")).toHaveAttribute("src", /google\.com\/maps/);
  });

  test("halaman yang tidak ada menampilkan 404 berbahasa Indonesia", async ({ page }) => {
    const res = await page.goto("/halaman-tidak-ada");
    expect(res?.status()).toBe(404);
    await expect(page.getByRole("heading", { name: "Halaman tidak ditemukan" })).toBeVisible();
  });
});
