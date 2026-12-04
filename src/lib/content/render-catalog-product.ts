import { readFileSync } from "node:fs";
import { join } from "node:path";

import { getCatalogProduct, type CatalogProduct } from "./catalog-products";
import { whatsAppQuoteUrl } from "./contact";
import { HUB_COLLECTIONS } from "./hub-collections";
import type { HubProduct } from "./hub-collection-types";

const SHELL_PATH = join(process.cwd(), "src/content/pages/product-detail.html");

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function truncateDescription(text: string, maxLen: number): string {
  const trimmed = text.trim();
  if (trimmed.length <= maxLen) return trimmed;
  return `${trimmed.slice(0, maxLen - 1).trim()}…`;
}

function renderProductDetailsSection(
  product: CatalogProduct,
  detailBlurb: string,
): string {
  return `      <section class="bg-surface-container border-y border-outline-variant py-section-lg">
        <div class="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl">
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
            <div class="lg:col-span-7 flex flex-col gap-gutter-md">
              <span class="font-label text-label-sm uppercase tracking-widest text-primary-emphasis">About this product</span>
              <h2 class="font-title text-headline-md text-on-surface">${escapeHtml(product.title)}</h2>
              <p class="font-body text-body-md text-on-surface-variant max-w-prose text-pretty">${escapeHtml(product.description)}</p>
              <p class="font-body text-body-md text-on-surface-variant max-w-prose text-pretty">${escapeHtml(detailBlurb)}</p>
            </div>
            <div class="lg:col-span-5 bg-surface-container-low border border-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-sm">
              <h3 class="font-title text-title-md text-on-surface">How to order</h3>
              <ul class="flex flex-col gap-gutter-xs font-body text-body-sm text-on-surface-variant">
                <li class="flex items-start gap-2"><span class="material-symbols-outlined text-primary-emphasis text-[18px] shrink-0" aria-hidden="true">chat</span>Message us on WhatsApp with quantity, size or stock preferences, and your artwork file.</li>
                <li class="flex items-start gap-2"><span class="material-symbols-outlined text-primary-emphasis text-[18px] shrink-0" aria-hidden="true">check</span>We review files for print readiness and send a digital proof when needed.</li>
                <li class="flex items-start gap-2"><span class="material-symbols-outlined text-primary-emphasis text-[18px] shrink-0" aria-hidden="true">local_shipping</span>Production and delivery across Pakistan — pickup available at our Lahore studio.</li>
              </ul>
              <p class="font-label text-label-md text-primary-emphasis tabular-nums pt-gutter-md mt-auto border-t border-outline-variant">${escapeHtml(product.priceLabel)}</p>
              <a href="${whatsAppQuoteUrl(product.title)}" target="_blank" rel="noopener noreferrer" class="mt-gutter-sm inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-sm bg-primary text-on-primary font-label border border-primary hover:bg-espresso hover:text-on-espresso hover:border-espresso transition-colors duration-state-change">
                <span class="material-symbols-outlined text-[18px]" aria-hidden="true">request_quote</span>
                <span class="font-label text-label-lg">Get a quote on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>`;
}

function renderRelatedProductCard(item: HubProduct & { handle: string }): string {
  const href = `/products/${item.handle}`;
  const wa = whatsAppQuoteUrl(item.title);
  return `            <article data-component-id="card-action" data-component-type="card" data-component-variant="action" class="relative bg-surface-container border border-outline-variant rounded-md overflow-hidden flex flex-col h-full hover:border-primary transition-colors duration-card-lift ease-card-lift">
              <a href="${href}" class="absolute inset-0 z-[1] rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary" aria-label="View ${escapeHtml(item.title)}"><span class="sr-only">View product</span></a>
              <div class="aspect-[4/3] bg-surface-container-low overflow-hidden">
                <img src="${item.image}" alt="${escapeHtml(item.alt)}" class="w-full h-full object-cover">
              </div>
              <div class="p-gutter-lg flex flex-col gap-gutter-sm flex-1">
                <header class="flex flex-col gap-gutter-xs">
                  <h3 class="font-title text-title-md text-on-surface">${escapeHtml(item.title)}</h3>
                  <p class="font-label text-label-md text-primary-emphasis tabular-nums">${escapeHtml(item.priceLabel)}</p>
                </header>
                <p class="font-body text-body-sm text-on-surface-variant text-pretty">${escapeHtml(truncateDescription(item.description, 120))}</p>
                <footer class="pt-gutter-md mt-auto flex items-center gap-gutter-sm border-t border-outline-variant relative z-[2]">
                  <a href="${href}" class="flex-1 inline-flex items-center justify-center px-gutter-sm py-2.5 rounded-sm bg-surface-container text-on-surface font-label border border-outline hover:border-primary transition-colors duration-state-change">
                    <span class="font-label text-label-md">Details</span>
                  </a>
                  <a href="${wa}" target="_blank" rel="noopener noreferrer" class="flex-1 inline-flex items-center justify-center px-gutter-sm py-2.5 rounded-sm bg-primary text-on-primary font-label border border-primary hover:bg-espresso hover:text-on-espresso hover:border-espresso transition-colors duration-state-change">
                    <span class="font-label text-label-md">Quote</span>
                  </a>
                </footer>
              </div>
            </article>`;
}

function renderRelatedProductsSection(product: CatalogProduct): string {
  const collection = HUB_COLLECTIONS[product.collectionSlug];
  const siblings = collection.products
    .filter((p) => p.handle && p.handle !== product.handle)
    .slice(0, 4);

  if (siblings.length === 0) {
    return "";
  }

  const cards = siblings
    .map((item) =>
      renderRelatedProductCard({ ...item, handle: item.handle as string }),
    )
    .join("\n\n");

  return `      <section class="bg-surface py-section-lg border-b border-outline-variant">
        <div class="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl flex flex-col gap-gutter-xl">
          <div class="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
            <div class="flex flex-col gap-gutter-xs">
              <span class="font-label text-label-sm uppercase tracking-widest text-primary-emphasis">More in this category</span>
              <h2 class="font-title text-headline-lg-mobile lg:text-headline-lg text-on-surface">Related products</h2>
            </div>
            <a href="/collections/${product.collectionSlug}" class="font-label text-label-lg text-primary-emphasis hover:text-on-surface transition-colors">
              View ${escapeHtml(product.collectionLabel)} →
            </a>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
${cards}
          </div>
        </div>
      </section>`;
}

export function renderCatalogProductPage(handle: string): string {
  const product = getCatalogProduct(handle);
  if (!product) {
    throw new Error(`Unknown catalog product handle: ${handle}`);
  }

  let html = readFileSync(SHELL_PATH, "utf8");
  const waQuote = whatsAppQuoteUrl(product.title);
  const detailBlurb = `Share your artwork or ideas on WhatsApp and our team will confirm pricing, minimum quantity, finishing options, and lead time before production.`;

  html = html.replace(
    /<title[^>]*>[\s\S]*?<\/title>/i,
    `<title>${escapeHtml(product.title)} — Printing Hub</title>`,
  );
  html = html.replace(
    /<meta[^>]*name=["']description["'][^>]*>/i,
    `<meta name="description" content="${escapeHtml(product.description)}">`,
  );

  html = html.replace(
    /Classic Custom Printed T-Shirt/g,
    escapeHtml(product.title),
  );
  html = html.replace(
    /<span class="font-label text-label-sm uppercase tracking-widest text-primary-emphasis">Custom Apparel<\/span>/,
    `<a href="/collections/${product.collectionSlug}" class="font-label text-label-sm uppercase tracking-widest text-primary-emphasis hover:text-on-surface transition-colors">${escapeHtml(product.collectionLabel)}</a>`,
  );

  html = html.replace(
    /<p class="font-body text-body-md text-on-surface-variant text-pretty">\s*Crafted from 240gsm[\s\S]*?<\/p>/,
    `<p class="font-body text-body-md text-on-surface-variant text-pretty">${escapeHtml(truncateDescription(product.description, 220))}</p>`,
  );

  html = html.replace(
    /id="main-product-image"[^>]*>/,
    `id="main-product-image" src="${product.image}" alt="${escapeHtml(product.alt)}" class="w-full h-full object-cover transition-transform duration-image-zoom ease-image-zoom origin-center">`,
  );

  html = html.replace(
    /<!-- Color Selection -->[\s\S]*?(?=            <!-- Primary Actions -->)/,
    "",
  );

  html = html.replace(
    /id="add-to-cart-btn"[\s\S]*?<\/button>\s*/,
    "",
  );

  html = html.replace(
    /(<a href="#footer" data-component-id="button-with-icon")/,
    `<a href="${waQuote}" target="_blank" rel="noopener noreferrer" data-component-id="button-with-icon"`,
  );

  html = html.replace(
    /<!-- BELOW PRODUCT INFO:[\s\S]*?<!-- Related Products -->/,
    `${renderProductDetailsSection(product, detailBlurb)}

      <!-- Related Products -->`,
  );

  const tailSections = [
    renderRelatedProductsSection(product),
    renderCollectionFaqSection(product),
  ]
    .filter(Boolean)
    .join("\n\n");

  html = html.replace(
    /<!-- Related Products -->[\s\S]*?(?=\n    <\/main>)/,
    tailSections,
  );

  return html;
}

function renderCollectionFaqSection(product: CatalogProduct): string {
  const faqs = HUB_COLLECTIONS[product.collectionSlug].faqs.slice(0, 3);
  if (faqs.length === 0) {
    return "";
  }

  const items = faqs
    .map(
      (faq, index) => `            <details class="group overflow-hidden px-gutter-lg py-gutter-md bg-surface-container border border-outline-variant rounded-lg"${index === 0 ? " open" : ""}>
              <summary class="flex items-center justify-between gap-gutter-md cursor-pointer list-none select-none focus-visible:outline-none">
                <span class="font-title text-title-md text-on-surface">${escapeHtml(faq.question)}</span>
                <span class="material-symbols-outlined text-[20px] text-primary-emphasis group-open:rotate-180 transition-transform duration-state-change" aria-hidden="true">expand_more</span>
              </summary>
              <div class="pt-gutter-sm">
                <p class="font-body text-body-md text-on-surface-variant text-pretty">${escapeHtml(faq.answer)}</p>
              </div>
            </details>`,
    )
    .join("\n\n");

  return `      <section id="product-faq" class="bg-surface-container-low py-section-lg">
        <div class="max-w-4xl mx-auto px-gutter-lg lg:px-gutter-xl flex flex-col gap-gutter-xl">
          <div class="text-center flex flex-col gap-gutter-xs">
            <span class="font-label text-label-sm uppercase tracking-widest text-primary-emphasis">Questions &amp; answers</span>
            <h2 class="font-title text-headline-lg-mobile lg:text-headline-lg text-on-surface">About ${escapeHtml(product.collectionLabel)}</h2>
          </div>
          <div class="flex flex-col gap-gutter-md">
${items}
          </div>
          <p class="text-center font-body text-body-sm text-on-surface-variant">
            <a href="/faq" class="text-primary-emphasis hover:text-on-surface underline transition-colors">View all FAQs</a>
          </p>
        </div>
      </section>`;
}