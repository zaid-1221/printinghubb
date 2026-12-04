import { readFileSync } from "node:fs";
import { join } from "node:path";

import {
  PRINTING_HUB_CATEGORIES,
  PRINTING_HUB_CATEGORY_FILTERS,
} from "./printing-hub-categories";

const SHELL_PATH = join(process.cwd(), "src/content/pages/categories.html");

const INJECT_START = "<!-- PH_CATEGORY_GRID_INJECT -->";
const INJECT_END = "<!-- /PH_CATEGORY_GRID_INJECT -->";

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function catalogImageSrc(catalogDir: string): string {
  return `/catalog/${catalogDir}/01.jpg`;
}

function renderFilterTabs() {
  const total = PRINTING_HUB_CATEGORIES.length;
  return PRINTING_HUB_CATEGORY_FILTERS.map((filter, index) => {
    const selected = index === 0;
    const label =
      filter.id === "all" ? `All (${total})` : filter.label;
    const classes = selected
      ? "cat-tab shrink-0 whitespace-nowrap px-gutter-md py-2 rounded-full bg-espresso text-on-espresso font-label border border-espresso transition-colors duration-state-change cursor-pointer"
      : "cat-tab shrink-0 whitespace-nowrap px-gutter-md py-2 rounded-full bg-surface-container text-on-surface-variant font-label border border-outline hover:bg-espresso hover:text-on-espresso hover:border-espresso transition-colors duration-state-change cursor-pointer";
    return `<button role="tab" type="button" data-cat-filter="${filter.id}" aria-selected="${String(selected)}" class="${classes}">
                  <span data-design-text-token="label-md" class="font-label text-label-md">${escapeHtml(label)}</span>
                </button>`;
  }).join("\n                ");
}

function renderCategoryCards() {
  return PRINTING_HUB_CATEGORIES.map((cat) => {
    const img = catalogImageSrc(cat.catalogDir);
    return `            <a href="/collections/${cat.slug}" data-cat="${cat.group}" data-component-id="card-interactive" data-component-type="card" data-component-variant="interactive" class="cat-card group bg-surface-container border border-outline-variant rounded-md overflow-hidden flex flex-col h-full hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-card-lift ease-card-lift">
              <div class="aspect-[4/3] bg-surface-container-low overflow-hidden">
                <img src="${img}" alt="${escapeHtml(cat.label)}" loading="lazy" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-image-zoom ease-image-zoom" onerror="this.src='https://images.unsplash.com/photo-1568667256549-094345857637?w=800&q=80'">
              </div>
              <div class="p-gutter-lg flex flex-col gap-gutter-xs flex-1">
                <div class="flex items-center justify-between gap-gutter-sm">
                  <h3 data-design-text-token="title-lg" class="font-title text-title-lg text-on-surface">${escapeHtml(cat.label)}</h3>
                </div>
                <p data-design-text-token="body-sm" class="font-body text-body-sm text-on-surface-variant text-pretty">${escapeHtml(cat.blurb)}</p>
                <span class="mt-auto pt-gutter-sm inline-flex items-center gap-gutter-xs text-primary-emphasis font-label">
                  <span data-design-text-token="label-md" class="font-label text-label-md">Browse ${escapeHtml(cat.label)}</span>
                  <span class="material-symbols-outlined text-[16px] group-hover:translate-x-1 transition-transform duration-state-change" aria-hidden="true">arrow_forward</span>
                </span>
              </div>
            </a>`;
  }).join("\n\n");
}

function renderCategorySection(): string {
  return `          <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-lg">
            <div class="max-w-2xl flex flex-col gap-gutter-xs">
              <span class="font-label text-label-sm uppercase tracking-widest text-primary-emphasis">All Categories</span>
              <h2 class="font-title text-headline-lg-mobile lg:text-headline-lg text-on-surface">
                Select a Printing Category
              </h2>
              <p class="font-body text-body-md text-on-surface-variant text-pretty">
                The same Business Corporate, Wedding, and Packaging collections as Printing Hub — browse by group or explore every category below.
              </p>
            </div>

            <div data-component-id="tabs-horizontal" data-component-type="tabs" data-component-variant="horizontal">
              <div role="tablist" aria-label="Filter printing categories" class="scrollbar-none flex flex-nowrap items-center gap-gutter-sm overflow-x-auto">
                ${renderFilterTabs()}
              </div>
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
${renderCategoryCards()}
          </div>`;
}

export function renderServicesPage(): string {
  const shell = readFileSync(SHELL_PATH, "utf8");
  const start = shell.indexOf(INJECT_START);
  const end = shell.indexOf(INJECT_END);
  if (start === -1 || end === -1 || end <= start) {
    throw new Error(
      `Missing ${INJECT_START} / ${INJECT_END} markers in categories.html`,
    );
  }

  const before = shell.slice(0, start + INJECT_START.length);
  const after = shell.slice(end);

  let out = before + "\n" + renderCategorySection() + "\n          " + after;

  out = out.replace(
    /<meta[^>]*name=["']description["'][^>]*>/i,
    `<meta name="description" content="Explore Printing Hub categories: business corporate stationery, wedding cards, packaging boxes, stickers, labels, and more.">`,
  );
  out = out.replace(
    /<title[^>]*>[\s\S]*?<\/title>/i,
    "<title>All Printing Categories — Printing Hub</title>",
  );

  return out;
}