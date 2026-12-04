import type { HubCorporateProduct } from "./corporate-products-hub";

export type HubProduct = HubCorporateProduct & { pop: number };

export type HubCollectionGroup = "business" | "wedding" | "packaging";

export type HubCollection = {
  slug: string;
  group: HubCollectionGroup;
  title: string;
  description: string;
  filterTitle: string;
  filterBlurb: string;
  itemKindPlural: string;
  gridTitle: string;
  filters: Array<{ id: string; label: string }>;
  products: HubProduct[];
  bulkHeadline: string;
  bulkBlurb: string;
  faqTag: string;
  faqs: Array<{ question: string; answer: string }>;
  footerServiceLabel: string;
};

export const STANDARD_STYLE_FILTERS: Array<{ id: string; label: string }> = [
  { id: "all", label: "All Styles" },
  { id: "classic", label: "Classic" },
  { id: "premium", label: "Premium" },
  { id: "signature", label: "Signature" },
];

export function productsFor(items: readonly HubCorporateProduct[]): HubProduct[] {
  return items.map((item, index) => ({ ...item, pop: index + 1 }));
}

export const WEDDING_COLLECTION_SLUGS = [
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
  "luxury-envelopes",
  "polaroid",
] as const;

export type WeddingCollectionSlug = (typeof WEDDING_COLLECTION_SLUGS)[number];

export const PACKAGING_COLLECTION_SLUGS = [
  "corrugated-box",
  "magnet-box",
  "shopping-bags",
  "labels",
  "flyers",
  "stickers",
] as const;

export type PackagingCollectionSlug = (typeof PACKAGING_COLLECTION_SLUGS)[number];

export const WEDDING_NAV_LABELS: Record<WeddingCollectionSlug, string> = {
  nikahnama: "Nikahnama",
  "favor-bags": "Favor Bags",
  "wax-seals-and-stamps": "Wax Seals & Stamps",
  "acrylic-wedding-cards": "Acrylic Wedding Cards",
  "budget-friendly-cards": "Budget Friendly Cards",
  "premium-wedding-cards": "Premium Wedding Cards",
  "menu-cards": "Menu Cards",
  "bid-boxes": "Bid Boxes",
  "acrylic-boxes": "Acrylic Boxes",
  "e-cards": "E-cards",
  "luxury-envelopes": "Luxury Envelopes",
  polaroid: "Polaroid",
};

export const PACKAGING_NAV_LABELS: Record<PackagingCollectionSlug, string> = {
  "corrugated-box": "Corrugated Box",
  "magnet-box": "Magnet Box",
  "shopping-bags": "Shopping Bags",
  labels: "Labels",
  flyers: "Flyers",
  stickers: "Stickers",
};

const WEDDING_FAQS: HubCollection["faqs"] = [
  {
    question: "How far ahead should we order wedding print?",
    answer:
      "Order 4–6 weeks before the event for premium suites. Rush turnaround is available when artwork is print-ready.",
  },
  {
    question: "Can you match invitation colors and fonts?",
    answer:
      "Yes. Share your palette, motifs, and reference cards — we align menus, favors, and boxes to the same artwork system.",
  },
  {
    question: "Do you ship wedding kits across Pakistan?",
    answer:
      "Nationwide courier delivery is available. Lahore pickup can be arranged for large invitation bundles.",
  },
];

const PACKAGING_FAQS: HubCollection["faqs"] = [
  {
    question: "What artwork format do you need for packaging?",
    answer:
      "Vector PDF or AI with 3mm bleed and dielines when applicable. We review files before production.",
  },
  {
    question: "What is the typical MOQ for printed packaging?",
    answer:
      "MOQs vary by item — labels and stickers often start around 100 units; rigid boxes may start at 25–50 units.",
  },
  {
    question: "Can you print prototypes before a full run?",
    answer:
      "Yes. Digital proofs and short sample runs are available for boxes, bags, and labels before bulk production.",
  },
];

export function weddingCollectionDefaults(label: string, blurb: string) {
  return {
    bulkHeadline: `Planning a full wedding suite with ${label}?`,
    bulkBlurb:
      "Bundle invitations, menus, favor packaging, and keepsakes with one artwork check — proofs, production, and delivery coordinated in one order.",
    faqTag: `${label} Guide`,
    faqs: WEDDING_FAQS,
    footerServiceLabel: label,
    filters: STANDARD_STYLE_FILTERS,
    filterTitle: `${label} Styles`,
    filterBlurb: `Filter classic, premium, and signature ${label.toLowerCase()} — same lineup as Printing Hub.`,
    itemKindPlural: `${label} Designs`,
    gridTitle: `All ${label} Styles`,
    description: `${blurb} WhatsApp us for pricing, MOQ, and lead times.`,
  };
}

export function packagingCollectionDefaults(label: string, blurb: string) {
  return {
    bulkHeadline: `Need ${label} for a product launch or retail rollout?`,
    bulkBlurb:
      "From short runs to bulk fulfillment — artwork review, color-accurate printing, and nationwide shipping in one quote.",
    faqTag: `${label} Guide`,
    faqs: PACKAGING_FAQS,
    footerServiceLabel: label,
    filters: STANDARD_STYLE_FILTERS,
    filterTitle: `${label} Options`,
    filterBlurb: `Browse classic, premium, and signature ${label.toLowerCase()} — matched to Printing Hub.`,
    itemKindPlural: `${label} Styles`,
    gridTitle: `All ${label} Styles`,
    description: `${blurb} Share your dielines or dimensions on WhatsApp for a custom quote.`,
  };
}