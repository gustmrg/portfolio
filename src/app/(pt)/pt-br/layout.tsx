import { DocumentLayout } from "../../document-layout";
import type { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL("https://gustavomiranda.dev"),
  applicationName: "Gustavo Miranda",
  authors: [{ name: "Gustavo Miranda", url: "https://gustavomiranda.dev" }],
  creator: "Gustavo Miranda",
  robots: { index: true, follow: true },
  twitter: { card: "summary_large_image" },
  icons: { icon: "/favicon.ico" },
};

export default function PortugueseLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <DocumentLayout lang="pt-BR">{children}</DocumentLayout>;
}
