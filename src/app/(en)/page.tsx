import { PortfolioPage } from "../components/portfolio-page";
import { getPortfolioContent } from "@/content/portfolio";
import type { Metadata } from "next";

const content = getPortfolioContent("en");

export const metadata: Metadata = {
  title: content.metadata.title,
  description: content.metadata.description,
  alternates: {
    canonical: "/",
    languages: { en: "/", "pt-BR": "/pt-br" },
  },
  openGraph: {
    title: content.metadata.title,
    description: content.metadata.description,
    url: "/",
    locale: "en_US",
  },
};

export default function EnglishPage() {
  return <PortfolioPage content={content} />;
}
