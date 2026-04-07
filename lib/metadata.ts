import type { Metadata } from "next";

export const siteMetadata = {
  name: "TraceDeck",
  description:
    "TraceDeck is a polished observability surface for AI systems, covering runs, prompts, evals, spend, and incident response in one coherent product.",
};

type MetadataInput = {
  title?: string;
  description?: string;
};

export function buildMetadata({ title, description }: MetadataInput = {}): Metadata {
  const pageTitle = title ?? siteMetadata.name;
  const pageDescription = description ?? siteMetadata.description;
  const fullTitle =
    pageTitle === siteMetadata.name ? siteMetadata.name : `${pageTitle} | ${siteMetadata.name}`;

  return {
    title: pageTitle,
    description: pageDescription,
    applicationName: siteMetadata.name,
    openGraph: {
      title: fullTitle,
      description: pageDescription,
      siteName: siteMetadata.name,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: pageDescription,
    },
  };
}
