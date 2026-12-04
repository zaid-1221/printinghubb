/** Canonical site URL — set `NEXT_PUBLIC_SITE_URL` in production (e.g. https://printinghub.pk). */
export function getSiteUrl(): URL {
  const fromEnv = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (fromEnv) {
    return new URL(fromEnv.endsWith("/") ? fromEnv.slice(0, -1) : fromEnv);
  }

  const vercel = process.env.VERCEL_URL?.trim();
  if (vercel) {
    return new URL(`https://${vercel.replace(/^https?:\/\//, "")}`);
  }

  return new URL("https://printinghub.pk");
}

export const SITE_NAME = "Printing Hub";

export const SITE_TAGLINE = "Premium Custom Printing & Packaging";

export const DEFAULT_OG_IMAGE_PATH = "/opengraph-image";

export const SITE_LOCALE = "en_PK";

export const SEO_KEYWORDS = [
  "custom printing Lahore",
  "printing services Pakistan",
  "business cards Lahore",
  "wedding cards Pakistan",
  "packaging boxes custom",
  "promotional products Pakistan",
  "Printing Hub",
] as const;