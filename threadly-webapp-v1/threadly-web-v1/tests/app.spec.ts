import { expect, test } from "@playwright/test";

test("renders the home page with its metadata", async ({ page }) => {
  await page.goto("/");

  await expect(page).toHaveTitle("Threadly");
  await expect(page.getByRole("heading", { name: "Threadly" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Thêm tùy chọn" })).toBeVisible();
});

test("opens the topic actions menu", async ({ page }) => {
  await page.goto("/");

  await page.getByRole("button", { name: "Thêm tùy chọn" }).click();

  await expect(page.getByRole("menuitem", { name: "Thêm dưới dạng cột" })).toBeVisible();
  await expect(page.getByRole("menuitem", { name: "Tạo bảng feed mới" })).toBeVisible();
  await expect(page.getByRole("menuitem", { name: "Báo cáo chủ đề" })).toBeVisible();
});

test("uses Inter for the sans and heading font utilities", async ({ page }) => {
  await page.goto("/");

  const fonts = await page.evaluate(() => {
    const container = document.createElement("div");
    const sans = document.createElement("span");
    const heading = document.createElement("span");
    container.style.fontFamily = "monospace";
    sans.className = "font-sans";
    heading.className = "font-heading";
    container.append(sans, heading);
    document.body.append(container);

    return {
      root: getComputedStyle(document.documentElement).fontFamily,
      sans: getComputedStyle(sans).fontFamily,
      heading: getComputedStyle(heading).fontFamily,
    };
  });

  expect(fonts.root).toMatch(/inter/i);
  expect(fonts.sans).toBe(fonts.root);
  expect(fonts.heading).toBe(fonts.root);
});

test("serves the requested robots policy", async ({ request }) => {
  const response = await request.get("/robots.txt");

  expect(response.ok()).toBeTruthy();
  expect(await response.text()).toBe(
    "Sitemap: https://precedent.dev/sitemap.xml\n\nUser-agent: *\nDisallow: /api\n",
  );
});
