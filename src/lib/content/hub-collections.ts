import {
  CORPORATE_COLLECTIONS,
  CORPORATE_COLLECTION_SLUGS,
  isCorporateCollectionSlug,
  type CorporateCollectionSlug,
} from "./corporate-collections";
import {
  PACKAGING_COLLECTIONS,
  PACKAGING_COLLECTION_SLUGS,
  isPackagingCollectionSlug,
  type PackagingCollectionSlug,
} from "./packaging-collections";
import {
  WEDDING_COLLECTIONS,
  WEDDING_COLLECTION_SLUGS,
  isWeddingCollectionSlug,
  type WeddingCollectionSlug,
} from "./wedding-collections";
import type { HubCollection, HubCollectionGroup } from "./hub-collection-types";

export type HubCollectionSlug =
  | CorporateCollectionSlug
  | WeddingCollectionSlug
  | PackagingCollectionSlug;

export const HUB_COLLECTION_SLUGS = [
  ...CORPORATE_COLLECTION_SLUGS,
  ...WEDDING_COLLECTION_SLUGS,
  ...PACKAGING_COLLECTION_SLUGS,
] as const;

function withBusinessGroup(
  collection: (typeof CORPORATE_COLLECTIONS)[CorporateCollectionSlug],
): HubCollection {
  const products = collection.products.map((product) => ({
    ...product,
    handle: product.handle ?? "",
  }));
  return { ...collection, group: "business", products };
}

const BUSINESS_COLLECTIONS = Object.fromEntries(
  CORPORATE_COLLECTION_SLUGS.map((slug) => [
    slug,
    withBusinessGroup(CORPORATE_COLLECTIONS[slug]),
  ]),
) as Record<CorporateCollectionSlug, HubCollection>;

export const HUB_COLLECTIONS: Record<HubCollectionSlug, HubCollection> = {
  ...BUSINESS_COLLECTIONS,
  ...WEDDING_COLLECTIONS,
  ...PACKAGING_COLLECTIONS,
};

export function isHubCollectionSlug(slug: string): slug is HubCollectionSlug {
  return (
    isCorporateCollectionSlug(slug) ||
    isWeddingCollectionSlug(slug) ||
    isPackagingCollectionSlug(slug)
  );
}

export function hubCollectionGroup(slug: HubCollectionSlug): HubCollectionGroup {
  return HUB_COLLECTIONS[slug].group;
}

export {
  CORPORATE_COLLECTION_SLUGS,
  WEDDING_COLLECTION_SLUGS,
  PACKAGING_COLLECTION_SLUGS,
  isCorporateCollectionSlug,
  isWeddingCollectionSlug,
  isPackagingCollectionSlug,
};