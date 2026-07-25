import { PortfolioPage } from "../../components/portfolio-page";
import { getPortfolioContent } from "@/content/portfolio";
import type { Metadata } from "next";

const content = getPortfolioContent("pt-br");

export const metadata: Metadata = {
  title: content.metadata.title,
  description: content.metadata.description,
  alternates: {
    canonical: "/pt-br",
    languages: { en: "/", "pt-BR": "/pt-br" },
  },
  openGraph: {
    title: content.metadata.title,
    description: content.metadata.description,
    url: "/pt-br",
    locale: "pt_BR",
  },
};

export default function PortuguesePage() {
  return <PortfolioPage content={content} />;
}
