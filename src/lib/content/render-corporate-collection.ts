import { readFileSync } from "node:fs";
import { join } from "node:path";

import {
  CORPORATE_COLLECTION_SLUGS,
  CORPORATE_NAV_LABELS,
  type CorporateCollectionSlug,
} from "./corporate-collections";
import {
  HUB_COLLECTIONS,
  type HubCollectionSlug,
} from "./hub-collections";
import { PACKAGING_COLLECTION_SLUGS } from "./packaging-collections";
import type { HubCollection, HubCollectionGroup } from "./hub-collection-types";
import {
  PACKAGING_NAV_LABELS,
  WEDDING_NAV_LABELS,
} from "./hub-collection-types";
import { WEDDING_COLLECTION_SLUGS } from "./wedding-collections";
import { whatsAppQuoteUrl } from "./contact";

const NAV_TOP_ACTIVE =
  "inline-flex items-center gap-1 font-label text-label-lg text-on-surface border-b-2 border-primary pb-1 transition-colors duration-state-change py-2";
const NAV_TOP_INACTIVE =
  "inline-flex items-center gap-1 font-label text-label-lg text-on-surface-variant hover:text-on-surface transition-colors duration-state-change py-2";

const MAIN_START = "<!-- Pen style filters -->";
const SHELL_PATH = join(
  process.cwd(),
  "src/content/pages/pen.html",
);

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function desktopNavItem(
  hrefSlug: string,
  label: string,
  activeSlug: string | false,
) {
  const isActive = activeSlug !== false && hrefSlug === activeSlug;
  const classes = isActive
    ? "block px-gutter-sm py-2 rounded-sm font-body text-body-sm text-on-surface bg-surface-container-low font-medium"
    : "block px-gutter-sm py-2 rounded-sm font-body text-body-sm text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface";
  const current = isActive ? ' aria-current="page"' : "";
  return `<li><a href="/collections/${hrefSlug}" class="${classes}"${current}>${escapeHtml(label)}</a></li>`;
}

function mobileNavLink(
  hrefSlug: string,
  label: string,
  activeSlug: string | false,
) {
  const isActive = activeSlug !== false && hrefSlug === activeSlug;
  const classes = isActive
    ? "font-body text-body-sm text-on-surface py-1.5 font-medium"
    : "font-body text-body-sm text-on-surface-variant py-1.5 hover:text-on-surface";
  const current = isActive ? ' aria-current="page"' : "";
  return `<a href="/collections/${hrefSlug}" class="${classes}"${current}>${escapeHtml(label)}</a>`;
}

function patchDropdownMenu(
  html: string,
  sectionComment: string,
  slugs: readonly string[],
  labels: Record<string, string>,
  activeSlug: string | false,
  mobileSummaryLabel: string,
  mobileViewAllHref: string,
  mobileViewAllText: string,
) {
  let out = html;
  const desktopItems = slugs
    .map((slug) => desktopNavItem(slug, labels[slug] ?? slug, activeSlug))
    .join("\n                ");

  const sectionPattern = new RegExp(
    `(<!-- ${sectionComment} -->[\\s\\S]*?<ul class="nav-dropdown-menu bg-surface-container border border-outline rounded-md p-gutter-sm shadow-lg flex flex-col gap-0\\.5">)[\\s\\S]*?(<\\/ul>)`,
  );
  out = out.replace(sectionPattern, `$1\n                ${desktopItems}\n              $2`);

  const mobileItems = slugs
    .map((slug) => mobileNavLink(slug, labels[slug] ?? slug, activeSlug))
    .join("\n              ");

  const mobilePattern = new RegExp(
    `(<summary class="font-label text-label-lg text-on-surface-variant cursor-pointer list-none flex items-center justify-between py-1">\\s*<span>${mobileSummaryLabel.replace(/&/g, "&")}<\\/span>[\\s\\S]*?<div class="mobile-nav-submenu-clip">\\s*<div class="pl-gutter-md pb-gutter-sm flex flex-col gap-0\\.5">)[\\s\\S]*?(<a href="${mobileViewAllHref.replace(/\//g, "\\/")}")`,
  );
  out = out.replace(mobilePattern, `$1\n              ${mobileItems}\n              $2`);

  return out;
}

function patchTopNavGroup(html: string, group: HubCollectionGroup) {
  const links: Array<{ href: string; active: boolean }> = [
    {
      href: "/collections/business-corporate",
      active: group === "business",
    },
    { href: "/collections/wedding", active: group === "wedding" },
    {
      href: "/collections/packaging-solutions",
      active: group === "packaging",
    },
  ];
  let out = html;
  for (const { href, active } of links) {
    const classes = active ? NAV_TOP_ACTIVE : NAV_TOP_INACTIVE;
    const pattern = new RegExp(
      `(href="${href.replace(/\//g, "\\/")}" class=")[^"]+(")`,
      "i",
    );
    out = out.replace(pattern, `$1${classes}$2`);
  }
  return out;
}

function patchPrimaryNav(html: string, slug: HubCollectionSlug) {
  const group = HUB_COLLECTIONS[slug].group;
  let out = patchTopNavGroup(html, group);

  const businessActive = group === "business" ? slug : false;
  out = patchDropdownMenu(
    out,
    "Business Corporate",
    CORPORATE_COLLECTION_SLUGS,
    CORPORATE_NAV_LABELS,
    businessActive,
    "Business Corporate",
    "/collections/business-corporate",
    "View all Business Corporate →",
  );

  const weddingLabels = WEDDING_NAV_LABELS as Record<string, string>;
  const weddingActive = group === "wedding" ? slug : false;
  out = patchDropdownMenu(
    out,
    "Wedding",
    WEDDING_COLLECTION_SLUGS,
    weddingLabels,
    weddingActive,
    "Wedding",
    "/collections/premium-wedding-cards",
    "View all Wedding →",
  );

  const packagingLabels = PACKAGING_NAV_LABELS as Record<string, string>;
  const packagingActive = group === "packaging" ? slug : false;
  out = patchDropdownMenu(
    out,
    "Packaging Solutions",
    PACKAGING_COLLECTION_SLUGS,
    packagingLabels,
    packagingActive,
    "Packaging Solutions",
    "/collections/packaging-solutions",
    "View all Packaging →",
  );

  return out;
}

function patchShellMeta(shell: string, collection: HubCollection) {
  let out = shell.replace(
    /<title[^>]*>[\s\S]*?<\/title>/i,
    `<title>${escapeHtml(collection.title)}</title>`,
  );
  out = out.replace(
    /<meta[^>]*name=["']description["'][^>]*>/i,
    `<meta name="description" content="${escapeHtml(collection.description)}">`,
  );
  const bulkId = `${collection.slug}-bulk-cta`;
  out = out.replace(/href="#pen-bulk-cta"/g, `href="#${bulkId}"`);
  return out;
}

const FILTER_TAB_ACTIVE_CLASS =
  "ccat-tab shrink-0 whitespace-nowrap inline-flex items-center justify-center px-gutter-lg py-3 rounded-full bg-primary text-on-primary font-label border border-primary hover:bg-espresso hover:text-on-espresso hover:border-espresso focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-state-change ease-state-change cursor-pointer";

const FILTER_TAB_INACTIVE_CLASS =
  "ccat-tab shrink-0 whitespace-nowrap inline-flex items-center justify-center px-gutter-lg py-3 rounded-full bg-surface-container text-on-surface font-label border border-outline hover:border-primary hover:bg-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-state-change ease-state-change cursor-pointer";

function renderFilters(collection: HubCollection) {
  const tabs = collection.filters
    .map((filter, index) => {
      const selected = index === 0;
      const tabClass = selected ? FILTER_TAB_ACTIVE_CLASS : FILTER_TAB_INACTIVE_CLASS;
      return `<button role="tab" type="button" data-ccat="${filter.id}" aria-selected="${String(selected)}" class="${tabClass}">
              <span data-design-text-token="label-lg" class="font-label text-label-lg">${filter.label}</span>
            </button>`;
    })
    .join("\n            ");

  return `      <!-- Collection style filters -->
      <section class="bg-surface-container border-b border-outline-variant py-gutter-xl">
        <div class="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl flex flex-col gap-gutter-lg">
          <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-md">
            <div class="flex flex-col gap-gutter-xs">
              <h2 class="font-title text-headline-sm text-on-surface">${collection.filterTitle}</h2>
              <p class="font-body text-body-sm text-on-surface-variant">${collection.filterBlurb}</p>
            </div>
            <div class="scrollbar-none flex flex-nowrap items-center justify-start lg:justify-end gap-gutter-sm overflow-x-auto shrink-0 max-w-full" role="tablist" aria-label="${escapeHtml(collection.filterTitle)}">
            ${tabs}
            </div>
          </div>
        </div>
      </section>`;
}

function renderProductCard(
  product: HubCollection["products"][number],
  bulkId: string,
) {
  const detailsHref = product.handle
    ? `/products/${product.handle}`
    : "/collections/cap";
  const quoteHref = product.handle
    ? whatsAppQuoteUrl(product.title)
    : `#${bulkId}`;
  const quoteExtraAttrs = product.handle
    ? ' target="_blank" rel="noopener noreferrer"'
    : "";

  return `            <article data-ccat="${product.cat}" data-pop="${product.pop}" data-price="${product.price}" data-component-id="card-action" data-component-type="card" data-component-variant="action" class="coll-card bg-surface-container border border-outline-variant rounded-md overflow-hidden flex flex-col h-full hover:border-primary transition-colors duration-card-lift ease-card-lift">
              <a href="${detailsHref}" class="aspect-[4/3] bg-surface-container-low overflow-hidden block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
                <img src="${product.image}" alt="${escapeHtml(product.alt)}" class="w-full h-full object-cover">
              </a>
              <div class="p-gutter-lg flex flex-col gap-gutter-sm flex-1">
                <header class="flex flex-col gap-gutter-xs">
                  <h3 data-design-text-token="title-md" class="font-title text-title-md text-on-surface">
                    <a href="${detailsHref}" class="text-inherit hover:text-primary-emphasis transition-colors">${product.title}</a>
                  </h3>
                  <p data-design-text-token="label-md" class="font-label text-label-md text-primary-emphasis tabular-nums">${product.priceLabel}</p>
                </header>
                <p data-design-text-token="body-sm" class="font-body text-body-sm text-on-surface-variant text-pretty">${product.description}</p>
                <footer class="pt-gutter-md mt-auto flex items-center gap-gutter-sm border-t border-outline-variant">
                  <a href="${detailsHref}" class="flex-1 inline-flex items-center justify-center px-gutter-sm py-2.5 rounded-full bg-surface-container text-on-surface font-label border border-outline hover:border-primary transition-colors duration-state-change">
                    <span data-design-text-token="label-md" class="font-label text-label-md">Details</span>
                  </a>
                  <a href="${quoteHref}"${quoteExtraAttrs} class="flex-1 inline-flex items-center justify-center px-gutter-sm py-2.5 rounded-full bg-primary text-on-primary font-label border border-primary hover:bg-espresso hover:text-on-espresso hover:border-espresso transition-colors duration-state-change">
                    <span data-design-text-token="label-md" class="font-label text-label-md">Quote</span>
                  </a>
                </footer>
              </div>
            </article>`;
}

function renderGridFixed(collection: HubCollection) {
  const bulkId = `${collection.slug}-bulk-cta`;
  const cards = collection.products
    .map((product) => renderProductCard(product, bulkId))
    .join("\n");

  return `      <!-- Collection product grid -->
      <section id="${collection.slug}-types" class="bg-surface-container-low py-section-lg border-b border-outline-variant">
        <div class="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl">
          <div id="coll-grid" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
${cards}
          </div>
        </div>
      </section>`;
}

function renderBulkCta(collection: HubCollection) {
  const bulkId = `${collection.slug}-bulk-cta`;
  return `
<section id="${bulkId}" class="bg-surface-container-high border-b border-outline py-section-sm">
        <div class="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl flex flex-col lg:flex-row items-start lg:items-center justify-between gap-gutter-lg">
          <div class="max-w-2xl flex flex-col gap-gutter-xs">
            <span class="font-label text-label-sm uppercase tracking-widest text-primary-emphasis">Bulk &amp; Corporate Orders</span>
            <h2 class="font-title text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
              ${collection.bulkHeadline}
            </h2>
            <p class="font-body text-body-md text-on-surface-variant text-pretty">
              ${collection.bulkBlurb}
            </p>
          </div>
          <a href="#footer" data-component-id="button-with-icon" data-component-type="button" data-component-variant="with-icon" class="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-sm bg-espresso text-on-espresso font-label border border-espresso hover:bg-primary hover:text-on-primary hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-state-change ease-state-change cursor-pointer shrink-0">
            <span class="material-symbols-outlined text-[18px]" aria-hidden="true">request_quote</span>
            <span data-design-text-token="label-lg" class="font-label text-label-lg">Request Bulk Quote</span>
          </a>
        </div>
      </section>`;
}

function renderFaq(collection: HubCollection) {
  const faqId = `${collection.slug}-faq`;
  const bulkId = `${collection.slug}-bulk-cta`;
  const items = collection.faqs
    .map((faq, index) => {
      const open = index === 0 ? " open" : "";
      return `            <details class="group overflow-hidden px-gutter-lg py-gutter-md bg-surface-container border border-outline-variant rounded-lg"${open}>
              <summary class="flex items-center justify-between gap-gutter-md cursor-pointer list-none select-none focus-visible:outline-none">
                <span data-design-text-token="title-md" class="font-title text-title-md text-on-surface">${faq.question}</span>
                <span class="material-symbols-outlined text-[20px] text-primary-emphasis group-open:rotate-180 transition-transform duration-state-change" aria-hidden="true">expand_more</span>
              </summary>
              <div class="pt-gutter-sm">
                <p data-design-text-token="body-md" class="font-body text-body-md text-on-surface-variant text-pretty">${faq.answer}</p>
              </div>
            </details>`;
    })
    .join("\n");

  return `      <section id="${faqId}" class="bg-surface-container-low py-section-lg">
        <div class="max-w-4xl mx-auto px-gutter-lg lg:px-gutter-xl flex flex-col gap-gutter-xl">
          <div class="text-center flex flex-col gap-gutter-xs">
            <span class="font-label text-label-sm uppercase tracking-widest text-primary-emphasis">${collection.faqTag}</span>
            <h2 class="font-title text-headline-lg-mobile lg:text-headline-lg text-on-surface">Frequently Asked Questions</h2>
          </div>
          <div data-component-id="accordion-group" data-component-type="accordion" data-component-variant="group" class="flex flex-col gap-gutter-md">
${items}
          </div>
        </div>
      </section>
      <!-- footer anchor ids -->
      <span id="footer-link-faq" data-faq="${faqId}" data-bulk="${bulkId}" hidden></span>`;
}

const COLLECTION_PAGE_SCRIPT = `
    (function () {      const cTabs = document.querySelectorAll('.ccat-tab');
      const cCards = Array.from(document.querySelectorAll('.coll-card'));

      const filterTabActive = ${JSON.stringify(FILTER_TAB_ACTIVE_CLASS)};
      const filterTabInactive = ${JSON.stringify(FILTER_TAB_INACTIVE_CLASS)};

      cTabs.forEach(function (tab) {
        tab.addEventListener('click', function () {
          const filter = tab.getAttribute('data-ccat');
          cTabs.forEach(function (t) {
            const active = t === tab;
            t.setAttribute('aria-selected', String(active));
            t.className = active ? filterTabActive : filterTabInactive;
          });
          cCards.forEach(function (card) {
            const cat = card.getAttribute('data-ccat');
            if (filter === 'all' || cat === filter) {
              card.classList.remove('hidden');
            } else {
              card.classList.add('hidden');
            }
          });
        });
      });
    })();
`;

function patchFooter(shellAfter: string, collection: HubCollection) {
  const bulkId = `${collection.slug}-bulk-cta`;
  const faqId = `${collection.slug}-faq`;
  let out = shellAfter;
  out = out.replace(/href="#pen-faq"/g, `href="#${faqId}"`);
  out = out.replace(/href="#pen-bulk-cta"/g, `href="#${bulkId}"`);
  out = out.replace(
    /<a href="\/collections\/pen" class="font-body text-body-sm text-on-surface-variant hover:text-on-surface transition-colors">Custom Pens<\/a>/,
    `<a href="/collections/${collection.slug}" class="font-body text-body-sm text-on-surface-variant hover:text-on-surface transition-colors">${collection.footerServiceLabel}</a>`,
  );
  return out;
}

function stripPenMainScript(footerAndScripts: string) {
  return footerAndScripts.replace(
    /<!-- Interactive Header, Filter & Sort Script -->[\s\S]*?<\/script>\s*/,
    `<!-- Interactive Header, Filter & Sort Script -->\n  <script>${COLLECTION_PAGE_SCRIPT}\n  </script>\n\n`,
  );
}

export function renderHubCollectionPage(slug: HubCollectionSlug): string {
  const collection = HUB_COLLECTIONS[slug];
  const penRaw = readFileSync(SHELL_PATH, "utf8");
  const startIdx = penRaw.indexOf(MAIN_START);
  if (startIdx === -1) {
    throw new Error("pen.html shell is missing collection main marker");
  }
  const afterStart = penRaw.slice(startIdx);
  const mainEnd = afterStart.indexOf("</main>");
  if (mainEnd === -1) {
    throw new Error("pen.html shell is missing </main>");
  }

  const shellBefore = penRaw.slice(0, startIdx);
  const shellAfter = stripPenMainScript(afterStart.slice(mainEnd));

  const main = [
    renderFilters(collection),
    renderGridFixed(collection),
    renderBulkCta(collection),
    renderFaq(collection),
  ].join("\n\n");

  let document = patchShellMeta(shellBefore, collection);
  document = patchPrimaryNav(document, slug);
  document += main;
  document += patchFooter(shellAfter, collection);

  return document;
}

/** @deprecated Use `renderHubCollectionPage` */
export function renderCorporateCollectionPage(
  slug: CorporateCollectionSlug,
): string {
  return renderHubCollectionPage(slug);
}