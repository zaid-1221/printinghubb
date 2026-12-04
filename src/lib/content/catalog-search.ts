import { HUB_COLLECTIONS } from "./hub-collections";

export type CatalogSearchResult = {
  href: string;
  title: string;
  subtitle: string;
  kind: "product" | "collection";
};

type SearchIndexEntry = CatalogSearchResult & { haystack: string };

function normalizeHaystack(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/** Extra terms marketing copy mentions but slugs do not (e.g. t-shirt → caps collection). */
const SEARCH_ALIASES: Array<{
  terms: string;
  href: string;
  title: string;
  subtitle: string;
}> = [
  {
    terms: "tshirt t shirt tee tees custom t-shirts apparel",
    href: "/collections/cap",
    title: "Custom T-Shirts & Caps",
    subtitle: "Embroidered caps and custom apparel printing",
  },
  {
    terms: "rigid box luxury box magnet gift box",
    href: "/collections/magnet-box",
    title: "Rigid & Magnet Boxes",
    subtitle: "Premium packaging boxes",
  },
  {
    terms: "foil business card foil card",
    href: "/collections/business-cards",
    title: "Business Cards",
    subtitle: "Foil, emboss, and premium stocks",
  },
  {
    terms: "wedding invite invitation card nikah",
    href: "/collections/premium-wedding-cards",
    title: "Wedding Cards",
    subtitle: "Invitations and wedding print",
  },
];

function buildSearchIndex(): SearchIndexEntry[] {
  const entries: SearchIndexEntry[] = [];

  for (const [slug, collection] of Object.entries(HUB_COLLECTIONS)) {
    entries.push({
      href: `/collections/${slug}`,
      title: collection.footerServiceLabel,
      subtitle: collection.gridTitle,
      kind: "collection",
      haystack: normalizeHaystack(
        `${slug} ${collection.footerServiceLabel} ${collection.title} ${collection.description} ${collection.itemKindPlural}`,
      ),
    });

    for (const product of collection.products) {
      if (!product.handle) continue;
      entries.push({
        href: `/products/${product.handle}`,
        title: product.title,
        subtitle: collection.footerServiceLabel,
        kind: "product",
        haystack: normalizeHaystack(
          `${product.title} ${product.handle} ${product.description} ${product.alt} ${slug} ${collection.footerServiceLabel}`,
        ),
      });
    }
  }

  for (const alias of SEARCH_ALIASES) {
    entries.push({
      href: alias.href,
      title: alias.title,
      subtitle: alias.subtitle,
      kind: "collection",
      haystack: normalizeHaystack(alias.terms),
    });
  }

  return entries;
}

let cachedIndex: SearchIndexEntry[] | null = null;

function getIndex(): SearchIndexEntry[] {
  if (!cachedIndex) cachedIndex = buildSearchIndex();
  return cachedIndex;
}

function scoreEntry(entry: SearchIndexEntry, query: string, tokens: string[]): number {
  const qCompact = query.replace(/\s+/g, "");
  const hayCompact = entry.haystack.replace(/\s+/g, "");
  let score = 0;

  if (qCompact.length >= 2 && hayCompact.includes(qCompact)) score += 120;
  if (entry.haystack.includes(query)) score += 40;

  for (const token of tokens) {
    if (token.length < 2) continue;
    if (entry.haystack.includes(token)) score += 12;
    if (entry.title.toLowerCase().includes(token)) score += 8;
    if (normalizeHaystack(entry.title).startsWith(token)) score += 6;
  }

  return score;
}

export function searchCatalog(query: string, limit = 8): CatalogSearchResult[] {
  const normalized = normalizeHaystack(query);
  if (normalized.length < 1) return [];

  const tokens = normalized.split(" ").filter(Boolean);
  const scored: Array<CatalogSearchResult & { score: number }> = [];

  for (const entry of getIndex()) {
    const score = scoreEntry(entry, normalized, tokens);
    if (score <= 0) continue;
    scored.push({
      href: entry.href,
      title: entry.title,
      subtitle: entry.subtitle,
      kind: entry.kind,
      score,
    });
  }

  scored.sort(
    (a, b) => b.score - a.score || a.title.localeCompare(b.title),
  );

  const seen = new Set<string>();
  const results: CatalogSearchResult[] = [];
  for (const item of scored) {
    if (seen.has(item.href)) continue;
    seen.add(item.href);
    results.push({
      href: item.href,
      title: item.title,
      subtitle: item.subtitle,
      kind: item.kind,
    });
    if (results.length >= limit) break;
  }

  return results;
}