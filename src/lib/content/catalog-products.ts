import type { HubProduct } from "./hub-collection-types";
import { HUB_COLLECTIONS, type HubCollectionSlug } from "./hub-collections";

export type CatalogProduct = HubProduct & {
  handle: string;
  collectionSlug: HubCollectionSlug;
  collectionLabel: string;
};

function collectCatalogProducts(): CatalogProduct[] {
  const items: CatalogProduct[] = [];
  for (const [slug, collection] of Object.entries(HUB_COLLECTIONS) as [
    HubCollectionSlug,
    (typeof HUB_COLLECTIONS)[HubCollectionSlug],
  ][]) {
    for (const product of collection.products) {
      if (!product.handle) continue;
      items.push({
        ...product,
        handle: product.handle,
        collectionSlug: slug,
        collectionLabel: collection.footerServiceLabel,
      });
    }
  }
  return items;
}

const CATALOG_PRODUCTS = collectCatalogProducts();

export const CATALOG_PRODUCT_HANDLES: readonly string[] =
  CATALOG_PRODUCTS.map((p) => p.handle);

export function isCatalogProductHandle(handle: string): boolean {
  return CATALOG_PRODUCT_HANDLES.includes(handle);
}

export function getCatalogProduct(
  handle: string,
): CatalogProduct | undefined {
  return CATALOG_PRODUCTS.find((p) => p.handle === handle);
}