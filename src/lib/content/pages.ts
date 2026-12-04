import {
  HUB_COLLECTION_SLUGS,
  type HubCollectionSlug,
} from "./hub-collections";

/** Static HTML page slugs → source files under `src/content/pages/`. */
const STATIC_PAGE_SOURCES = {
  homepage: "homepage.html",
  "product-detail": "product-detail.html",
  services: "categories.html",
  "wedding-cards": "wedding-cards.html",
  about: "about.html",
  "privacy-policy": "privacy-policy.html",
  terms: "terms.html",
  faq: "faq.html",
} as const;

const HUB_COLLECTION_PAGE_SOURCES = Object.fromEntries(
  HUB_COLLECTION_SLUGS.map((slug) => [slug, `${slug}.html`]),
) as Record<HubCollectionSlug, string>;

export const PAGE_SOURCES = {
  ...STATIC_PAGE_SOURCES,
  ...HUB_COLLECTION_PAGE_SOURCES,
} as const;

export type PageId = keyof typeof PAGE_SOURCES;