import { readFileSync } from "node:fs";
import { join } from "node:path";

import { isHubCollectionSlug } from "./hub-collections";
import { parsePageHtml, type ParsedPage } from "./parse";
import { PAGE_SOURCES, type PageId } from "./pages";
import { isCatalogProductHandle } from "./catalog-products";
import { renderCatalogProductPage } from "./render-catalog-product";
import { renderHubCollectionPage } from "./render-corporate-collection";
import { renderServicesPage } from "./render-services-page";

export { PAGE_SOURCES, type PageId } from "./pages";

export function loadPage(pageId: PageId): ParsedPage {
  if (isHubCollectionSlug(pageId)) {
    const raw = renderHubCollectionPage(pageId);
    return parsePageHtml(raw, pageId);
  }

  if (pageId === "services") {
    const raw = renderServicesPage();
    return parsePageHtml(raw, pageId);
  }

  const fileName = PAGE_SOURCES[pageId];
  const filePath = join(process.cwd(), "src/content/pages", fileName);
  const raw = readFileSync(filePath, "utf8");
  return parsePageHtml(raw, pageId);
}

export function loadCatalogProduct(handle: string): ParsedPage {
  if (!isCatalogProductHandle(handle)) {
    throw new Error(`Unknown catalog product: ${handle}`);
  }
  const raw = renderCatalogProductPage(handle);
  return parsePageHtml(raw, "product-detail");
}