import type { Metadata } from "next";

export const SITE_URL = "https://www.lalanicomputers.com";
export const SITE_NAME = "Lalani Computers";
export const DEFAULT_OG_IMAGE = {
  url: `${SITE_URL}/logo.png`,
  width: 1200,
  height: 630,
  alt: "Lalani Computers - Enterprise IT Hardware & Solutions Mumbai",
};

export interface PageMetadataInput {
  path: string;
  title: string;
  description: string;
  type?: "website" | "article";
}

export function buildPageMetadata({
  path,
  title,
  description,
  type = "website",
}: PageMetadataInput): Metadata {
  const normalizedPath = path === "/" ? "/" : path.startsWith("/") ? path : `/${path}`;
  const canonicalUrl = normalizedPath === "/" ? `${SITE_URL}/` : `${SITE_URL}${normalizedPath}`;

  return {
    alternates: { canonical: canonicalUrl },
    title,
    description,
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: SITE_NAME,
      locale: "en_IN",
      type,
      images: [DEFAULT_OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [DEFAULT_OG_IMAGE.url],
    },
  };
}

