import {
  PRINTING_HUB_CATEGORIES,
  type PrintingHubCategory,
} from "./printing-hub-categories";

/** Matches desktop/mobile primary nav — Business Corporate + Packaging Solutions. */
const PRODUCT_CATALOG_NAV_SLUGS: readonly string[] = [
  "pen",
  "calendar",
  "notebook",
  "booklet",
  "wallet",
  "business-cards",
  "usb",
  "keychain",
  "cap",
  "bottle",
  "envelope",
  "paper-bag",
  "corrugated-box",
  "magnet-box",
  "shopping-bags",
  "labels",
  "flyers",
];

/** Matches primary nav — Wedding submenu. */
const POPULAR_ESSENTIALS_NAV_SLUGS: readonly string[] = [
  "nikahnama",
  "favor-bags",
  "wax-seals-and-stamps",
  "acrylic-wedding-cards",
  "budget-friendly-cards",
  "premium-wedding-cards",
  "menu-cards",
  "bid-boxes",
  "acrylic-boxes",
  "e-cards",
];

/** Product Catalog grid: 4 columns × 3 rows on large screens. */
const PRODUCT_CATALOG_VISIBLE_COUNT = 12;

/** Popular Essentials grid: 4 columns × 2 rows on large screens. */
const POPULAR_ESSENTIALS_VISIBLE_COUNT = 8;

const CATALOG_GRID_START = "<!-- PH_HOMEPAGE_PRODUCT_CATALOG_GRID -->";
const CATALOG_GRID_END = "<!-- /PH_HOMEPAGE_PRODUCT_CATALOG_GRID -->";
const ESSENTIALS_GRID_START = "<!-- PH_HOMEPAGE_POPULAR_ESSENTIALS_GRID -->";
const ESSENTIALS_GRID_END = "<!-- /PH_HOMEPAGE_POPULAR_ESSENTIALS_GRID -->";
const PORTFOLIO_OVERFLOW_START = "<!-- PH_HOMEPAGE_PORTFOLIO_CATALOG_OVERFLOW -->";
const PORTFOLIO_OVERFLOW_END = "<!-- /PH_HOMEPAGE_PORTFOLIO_CATALOG_OVERFLOW -->";

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function categoriesInNavOrder(slugs: readonly string[]): PrintingHubCategory[] {
  const bySlug = new Map(
    PRINTING_HUB_CATEGORIES.map((cat) => [cat.slug, cat] as const),
  );
  const items: PrintingHubCategory[] = [];
  for (const slug of slugs) {
    const cat = bySlug.get(slug);
    if (cat) items.push(cat);
  }
  return items;
}

function catalogImageSrc(catalogDir: string): string {
  return `/catalog/${catalogDir}/01.jpg`;
}

function renderNavCategoryCard(cat: PrintingHubCategory): string {
  const img = catalogImageSrc(cat.catalogDir);
  return `            <a href="/collections/${cat.slug}" data-component-id="card-interactive" data-component-type="card" data-component-variant="interactive" class="group bg-surface-container border border-outline-variant rounded-md overflow-hidden flex flex-col h-full hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-card-lift ease-card-lift">
              <div class="aspect-[4/3] bg-surface-container-low overflow-hidden">
                <img src="${img}" alt="${escapeHtml(cat.label)}" loading="lazy" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-image-zoom ease-image-zoom" onerror="this.src='https://images.unsplash.com/photo-1568667256549-094345857637?w=800&q=80'">
              </div>
              <div class="p-gutter-lg flex flex-col gap-gutter-xs flex-1">
                <header><h3 data-design-text-token="title-lg" class="font-title text-title-lg text-on-surface">${escapeHtml(cat.label)}</h3></header>
                <p data-design-text-token="body-sm" class="font-body text-body-sm text-on-surface-variant text-pretty">${escapeHtml(cat.blurb)}</p>
                <span class="mt-auto pt-gutter-sm inline-flex items-center gap-gutter-xs text-primary-emphasis font-label">
                  <span data-design-text-token="label-md" class="font-label text-label-md">Browse ${escapeHtml(cat.label)}</span>
                  <span class="material-symbols-outlined text-[16px] group-hover:translate-x-1 transition-transform duration-state-change" aria-hidden="true">arrow_forward</span>
                </span>
              </div>
            </a>`;
}

function renderCategoryGrid(categories: PrintingHubCategory[]): string {
  const cards = categories.map(renderNavCategoryCard).join("\n\n");
  return `<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
${cards}
          </div>`;
}

function spliceInjectedGrid(
  html: string,
  start: string,
  end: string,
  gridHtml: string,
): string {
  const startIdx = html.indexOf(start);
  const endIdx = html.indexOf(end);
  if (startIdx === -1 || endIdx === -1 || endIdx <= startIdx) {
    return html;
  }
  const before = html.slice(0, startIdx + start.length);
  const after = html.slice(endIdx);
  return `${before}\n          ${gridHtml}\n          ${after}`;
}

export function injectHomepageCatalogSections(html: string): string {
  if (!html.includes(CATALOG_GRID_START)) {
    return html;
  }

  const productCatalogAll = categoriesInNavOrder(PRODUCT_CATALOG_NAV_SLUGS);
  const productCatalogPrimary = productCatalogAll.slice(
    0,
    PRODUCT_CATALOG_VISIBLE_COUNT,
  );
  const productCatalogOverflow = productCatalogAll.slice(
    PRODUCT_CATALOG_VISIBLE_COUNT,
  );
  const popularEssentialsAll = categoriesInNavOrder(
    POPULAR_ESSENTIALS_NAV_SLUGS,
  );
  const popularEssentialsPrimary = popularEssentialsAll.slice(
    0,
    POPULAR_ESSENTIALS_VISIBLE_COUNT,
  );
  const popularEssentialsOverflow = popularEssentialsAll.slice(
    POPULAR_ESSENTIALS_VISIBLE_COUNT,
  );
  const portfolioCategories = [
    ...productCatalogOverflow,
    ...popularEssentialsOverflow,
  ];

  let out = spliceInjectedGrid(
    html,
    CATALOG_GRID_START,
    CATALOG_GRID_END,
    renderCategoryGrid(productCatalogPrimary),
  );
  out = spliceInjectedGrid(
    out,
    ESSENTIALS_GRID_START,
    ESSENTIALS_GRID_END,
    renderCategoryGrid(popularEssentialsPrimary),
  );
  out = spliceInjectedGrid(
    out,
    PORTFOLIO_OVERFLOW_START,
    PORTFOLIO_OVERFLOW_END,
    renderCategoryGrid(portfolioCategories),
  );
  return out;
}