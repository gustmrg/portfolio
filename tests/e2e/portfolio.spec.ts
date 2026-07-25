import { expect, test } from "@playwright/test";

test.describe("portfolio", () => {
  test("renders the English portfolio and its recruiter-facing content", async ({ page }) => {
    await page.goto("/");

    await expect(page).toHaveTitle(/Backend & Platform Engineer/);
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      "software systems that stay useful",
    );
    await expect(page.locator("[data-project-id]")).toHaveCount(6);
    await expect(page.getByRole("link", { name: "Visit the blog" })).toHaveAttribute(
      "href",
      "https://blog.gustavomiranda.dev/",
    );
    await expect(page.getByText("New writing is being prepared")).toBeVisible();
    await expect(page.getByRole("link", { name: "Change language" })).toHaveAttribute(
      "href",
      "/pt-br",
    );
  });

  test("renders localized Portuguese content and metadata", async ({ page }) => {
    await page.goto("/pt-br");

    await expect(page).toHaveTitle(/Engenheiro Backend & Plataforma/);
    await expect(page.locator("html")).toHaveAttribute("lang", "pt-BR");
    await expect(page.getByRole("heading", { level: 2, name: "Projetos recentes" })).toBeVisible();
    await expect(page.locator("[data-project-id]")).toHaveCount(6);
    await expect(page.getByRole("link", { name: "Visitar o blog" })).toHaveAttribute(
      "href",
      "https://blog.gustavomiranda.dev/pt-br/",
    );
  });

  test("supports keyboard navigation and theme selection", async ({ page }) => {
    await page.goto("/");

    await page.keyboard.press("Tab");
    await expect(page.getByRole("link", { name: "Skip to content" })).toBeFocused();

    const theme = page.getByRole("button", { name: /^Theme:/ });
    await expect(theme).toBeEnabled();
    await theme.click();
    await expect(page.locator("html")).toHaveClass(/light/);
  });

  test("does not overflow at the active viewport", async ({ page }) => {
    await page.goto("/");
    const hasHorizontalOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
    );

    expect(hasHorizontalOverflow).toBe(false);
  });
});
