import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return [
    {
      url: "https://gustavomiranda.dev",
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
      alternates: {
        languages: {
          en: "https://gustavomiranda.dev",
          "pt-BR": "https://gustavomiranda.dev/pt-br",
        },
      },
    },
    {
      url: "https://gustavomiranda.dev/pt-br",
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
      alternates: {
        languages: {
          en: "https://gustavomiranda.dev",
          "pt-BR": "https://gustavomiranda.dev/pt-br",
        },
      },
    },
  ];
}
