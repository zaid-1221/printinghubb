import type { Metadata } from "next";

import {
  DEFAULT_OG_IMAGE_PATH,
  getSiteUrl,
  SITE_LOCALE,
  SITE_NAME,
  SEO_KEYWORDS,
} from "./site";

const MAX_DESCRIPTION_LENGTH = 160;
const MAX_OG_DESCRIPTION_LENGTH = 200;

export function truncateForMeta(
  text: string,
  maxLength: number = MAX_DESCRIPTION_LENGTH,
): string {
  const normalized = text.replace(/\s+/g, " ").trim();
  if (normalized.length <= maxLength) return normalized;
  const cut = normalized.slice(0, maxLength - 1);
  const lastSpace = cut.lastIndexOf(" ");
  const base = lastSpace > maxLength * 0.6 ? cut.slice(0, lastSpace) : cut;
  return `${base}…`;
}

export type BuildPageMetadataInput = {
  title: string;
  description: string;
  /** Path only, e.g. `/faq` */
  pathname: string;
  imagePath?: string;
  noindex?: boolean;
  type?: "website" | "article";
};

export function absoluteUrl(pathname: string): string {
  const site = getSiteUrl();
  const path = pathname.startsWith("/") ? pathname : `/${pathname}`;
  return new URL(path, site).toString();
}

export function absoluteImageUrl(imagePath: string): string {
  if (/^https?:\/\//i.test(imagePath)) return imagePath;
  const site = getSiteUrl();
  const path = imagePath.startsWith("/") ? imagePath : `/${imagePath}`;
  return new URL(path, site).toString();
}

/** Site-wide defaults for the root layout (no page-specific canonical). */
export function buildRootMetadata(): Metadata {
  const metaDescription =
    "Custom printing, wedding invites, luxury packaging, and branded merchandise in Lahore. Business cards, pens, stickers, boxes — fast delivery across Pakistan.";
  const ogImage = absoluteUrl(DEFAULT_OG_IMAGE_PATH);

  return {
    description: metaDescription,
    keywords: [...SEO_KEYWORDS],
    openGraph: {
      type: "website",
      locale: SITE_LOCALE,
      siteName: SITE_NAME,
      description: truncateForMeta(metaDescription, MAX_OG_DESCRIPTION_LENGTH),
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: `${SITE_NAME}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      description: truncateForMeta(metaDescription, MAX_OG_DESCRIPTION_LENGTH),
      images: [ogImage],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export function buildPageMetadata({
  title,
  description,
  pathname,
  imagePath,
  noindex = false,
  type = "website",
}: BuildPageMetadataInput): Metadata {
  const canonical = absoluteUrl(pathname);
  const metaDescription = truncateForMeta(description);
  const ogDescription = truncateForMeta(description, MAX_OG_DESCRIPTION_LENGTH);
  const ogImage = imagePath
    ? absoluteImageUrl(imagePath)
    : absoluteUrl(DEFAULT_OG_IMAGE_PATH);

  return {
    title,
    description: metaDescription,
    keywords: [...SEO_KEYWORDS],
    alternates: {
      canonical,
    },
    robots: noindex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
          },
        },
    openGraph: {
      type,
      locale: SITE_LOCALE,
      url: canonical,
      siteName: SITE_NAME,
      title,
      description: ogDescription,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: ogDescription,
      images: [ogImage],
    },
  };
}