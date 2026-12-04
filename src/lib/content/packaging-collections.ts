import { PRINTING_HUB_CATEGORIES } from "./printing-hub-categories";
import {
  packagingCollectionDefaults,
  productsFor,
  PACKAGING_COLLECTION_SLUGS,
  PACKAGING_NAV_LABELS,
  type HubCollection,
  type PackagingCollectionSlug,
} from "./hub-collection-types";
import { HUB_PACKAGING_PRODUCTS } from "./packaging-products-hub";

export { PACKAGING_COLLECTION_SLUGS, type PackagingCollectionSlug };

export function isPackagingCollectionSlug(
  slug: string,
): slug is PackagingCollectionSlug {
  return (PACKAGING_COLLECTION_SLUGS as readonly string[]).includes(slug);
}

function buildPackagingCollection(
  slug: PackagingCollectionSlug,
): HubCollection {
  const meta = PRINTING_HUB_CATEGORIES.find((c) => c.slug === slug);
  const label = PACKAGING_NAV_LABELS[slug];
  const blurb = meta?.blurb ?? `Custom ${label} for brands and retail.`;
  const defaults = packagingCollectionDefaults(label, blurb);
  const products = HUB_PACKAGING_PRODUCTS[slug] ?? [];

  return {
    slug,
    group: "packaging",
    title: `${label} — Printing Hub`,
    products: productsFor(products),
    ...defaults,
  };
}

export const PACKAGING_COLLECTIONS: Record<
  PackagingCollectionSlug,
  HubCollection
> = Object.fromEntries(
  PACKAGING_COLLECTION_SLUGS.map((slug) => [
    slug,
    buildPackagingCollection(slug),
  ]),
) as Record<PackagingCollectionSlug, HubCollection>;