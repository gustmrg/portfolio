import { describe, expect, it } from "vitest";
import { getPortfolioContent, portfolioContent } from "../../src/content/portfolio";

const absoluteUrl = (value: string) => {
  const url = new URL(value);
  return ["http:", "https:"].includes(url.protocol);
};

describe("portfolio content", () => {
  it("keeps the same six projects in both locales", () => {
    const englishIds = portfolioContent.en.projects.map((project) => project.id);
    const portugueseIds = portfolioContent["pt-br"].projects.map((project) => project.id);

    expect(englishIds).toHaveLength(6);
    expect(portugueseIds).toEqual(englishIds);
  });

  it.each(["en", "pt-br"] as const)("provides complete project data for %s", (locale) => {
    for (const project of getPortfolioContent(locale).projects) {
      expect(project.title).not.toBe("");
      expect(project.summary).not.toBe("");
      expect(project.outcome).not.toBe("");
      expect(project.trace.length).toBeGreaterThanOrEqual(3);
      expect(project.technologies.length).toBeGreaterThanOrEqual(3);
      expect(absoluteUrl(project.repositoryUrl)).toBe(true);
      if (project.productUrl) expect(absoluteUrl(project.productUrl)).toBe(true);
    }
  });

  it("maps locale routes and blog destinations explicitly", () => {
    expect(getPortfolioContent("en")).toMatchObject({
      path: "/",
      alternatePath: "/pt-br",
      writing: { url: "https://blog.gustavomiranda.dev/" },
    });
    expect(getPortfolioContent("pt-br")).toMatchObject({
      path: "/pt-br",
      alternatePath: "/",
      writing: { url: "https://blog.gustavomiranda.dev/pt-br/" },
    });
  });
});
