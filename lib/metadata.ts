import type { Metadata } from "next";
import { getCaseStudy } from "@/lib/case-studies";

export const SITE_URL = "https://www.msdarcy.design";
export const SITE_NAME = "Darcy McCabe — Product Design";

/**
 * Page metadata for a case study. Shares the project's card image, an
 * existing approved asset, as its social preview.
 */
export function caseStudyMetadata(slug: string, description: string): Metadata {
  const study = getCaseStudy(slug);
  const images = study.cardImage
    ? [{ url: study.cardImage, alt: `${study.title} case study preview` }]
    : undefined;
  return {
    title: study.title,
    description,
    alternates: { canonical: study.href },
    openGraph: {
      type: "article",
      siteName: SITE_NAME,
      title: `${study.title} — Darcy McCabe`,
      description,
      url: study.href,
      images,
    },
    twitter: {
      card: images ? "summary_large_image" : "summary",
      title: `${study.title} — Darcy McCabe`,
      description,
      images: images?.map((i) => i.url),
    },
  };
}

/** Page metadata for a top-level page, with matching social text. */
export function pageMetadata(title: string, description: string, path: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      title: `${title} — Darcy McCabe`,
      description,
      url: path,
    },
    twitter: { card: "summary", title: `${title} — Darcy McCabe`, description },
  };
}
