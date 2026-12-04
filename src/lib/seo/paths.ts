import { isHubCollectionSlug } from "@/lib/content/hub-collections";
import type { PageId } from "@/lib/content/pages";

const STATIC_PATHS: Partial<Record<PageId, string>> = {
  homepage: "/",
  services: "/services",
  "wedding-cards": "/wedding-cards",
  about: "/about",
  "privacy-policy": "/privacy-policy",
  terms: "/terms",
  faq: "/faq",
  "product-detail": "/product-detail",
};

/** Public pathname for a static HTML page id (not dynamic product routes). */
export function pathnameForPageId(pageId: PageId): string {
  if (pageId === "homepage") return "/";
  if (isHubCollectionSlug(pageId)) return `/collections/${pageId}`;
  return STATIC_PATHS[pageId] ?? `/${pageId}`;
}