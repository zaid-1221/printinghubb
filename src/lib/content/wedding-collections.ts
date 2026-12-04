import { PRINTING_HUB_CATEGORIES } from "./printing-hub-categories";
import {
  productsFor,
  weddingCollectionDefaults,
  WEDDING_COLLECTION_SLUGS,
  WEDDING_NAV_LABELS,
  type HubCollection,
  type WeddingCollectionSlug,
} from "./hub-collection-types";
import { HUB_WEDDING_PRODUCTS } from "./wedding-products-hub";

export { WEDDING_COLLECTION_SLUGS, type WeddingCollectionSlug };

export function isWeddingCollectionSlug(
  slug: string,
): slug is WeddingCollectionSlug {
  return (WEDDING_COLLECTION_SLUGS as readonly string[]).includes(slug);
}

function buildWeddingCollection(slug: WeddingCollectionSlug): HubCollection {
  const meta = PRINTING_HUB_CATEGORIES.find((c) => c.slug === slug);
  const label = WEDDING_NAV_LABELS[slug];
  const blurb = meta?.blurb ?? `Custom ${label} for weddings and celebrations.`;
  const defaults = weddingCollectionDefaults(label, blurb);
  const products = HUB_WEDDING_PRODUCTS[slug] ?? [];

  return {
    slug,
    group: "wedding",
    title: `${label} — Printing Hub`,
    products: productsFor(products),
    ...defaults,
  };
}

export const WEDDING_COLLECTIONS: Record<WeddingCollectionSlug, HubCollection> =
  Object.fromEntries(
    WEDDING_COLLECTION_SLUGS.map((slug) => [
      slug,
      buildWeddingCollection(slug),
    ]),
  ) as Record<WeddingCollectionSlug, HubCollection>;