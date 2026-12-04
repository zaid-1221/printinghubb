/** Printing Hub collection categories (aligned with `printinghub` nav & storefront). */

export type PrintingHubCategoryGroup = "business" | "wedding" | "packaging";

export type PrintingHubCategory = {
  slug: string;
  label: string;
  group: PrintingHubCategoryGroup;
  /** Path under `public/catalog/` for card image (`01.jpg`). */
  catalogDir: string;
  /** Filename under `catalogDir` for category cards (default `01.jpg`). */
  catalogImage?: string;
  blurb: string;
};

export function catalogCategoryImageSrc(
  cat: Pick<PrintingHubCategory, "catalogDir" | "catalogImage">,
): string {
  return `/catalog/${cat.catalogDir}/${cat.catalogImage ?? "01.jpg"}`;
}

export const PRINTING_HUB_CATEGORY_FILTERS: Array<{
  id: "all" | PrintingHubCategoryGroup;
  label: string;
}> = [
  { id: "all", label: "All" },
  { id: "business", label: "Business Corporate" },
  { id: "wedding", label: "Wedding" },
  { id: "packaging", label: "Packaging Solutions" },
];

/** Same subcollections as `printinghub/src/lib/mobile-nav-menu.ts`, plus featured storefront collections. */
export const PRINTING_HUB_CATEGORIES: PrintingHubCategory[] = [
  {
    slug: "pen",
    label: "Pen",
    group: "business",
    catalogDir: "pens",
    blurb: "Custom printed and engraved pens for corporate gifts and events.",
  },
  {
    slug: "calendar",
    label: "Calendar",
    group: "business",
    catalogDir: "calendars",
    blurb: "Branded desk and wall calendars for year-round visibility.",
  },
  {
    slug: "notebook",
    label: "Notebook",
    group: "business",
    catalogDir: "notebooks",
    blurb: "Wire-bound and softcover notebooks with your logo.",
  },
  {
    slug: "booklet",
    label: "Booklet",
    group: "business",
    catalogDir: "booklets",
    blurb: "Sales booklets, catalogs, and saddle-stitched brochures.",
  },
  {
    slug: "wallet",
    label: "Wallet",
    group: "business",
    catalogDir: "wallets-and-card-holders",
    blurb: "Card wallets, sleeves, and presentation holders.",
  },
  {
    slug: "business-cards",
    label: "Business Cards",
    group: "business",
    catalogDir: "business-cards",
    blurb: "Premium cards with foil, emboss, and textured stocks.",
  },
  {
    slug: "usb",
    label: "USB",
    group: "business",
    catalogDir: "usb-drives",
    blurb: "Logo USB drives for press kits and training materials.",
  },
  {
    slug: "keychain",
    label: "Keychain",
    group: "business",
    catalogDir: "keychains",
    blurb: "Metal, leather, and acrylic promotional keychains.",
  },
  {
    slug: "cap",
    label: "Cap",
    group: "business",
    catalogDir: "caps",
    blurb: "Embroidered caps and structured team headwear.",
  },
  {
    slug: "bottle",
    label: "Bottle",
    group: "business",
    catalogDir: "bottles",
    blurb: "Branded water bottles and steel flasks.",
  },
  {
    slug: "envelope",
    label: "Envelope",
    group: "business",
    catalogDir: "envelopes",
    blurb: "Printed commercial and invitation envelopes.",
  },
  {
    slug: "paper-bag",
    label: "Paper Bag",
    group: "business",
    catalogDir: "paper-bags",
    blurb: "Kraft and laminated paper bags with custom handles.",
  },
  {
    slug: "mugs",
    label: "Mugs",
    group: "business",
    catalogDir: "mugs",
    blurb: "Graphic and corporate gift mugs with custom printing.",
  },
  {
    slug: "nikahnama",
    label: "Nikahnama",
    group: "wedding",
    catalogDir: "nikahnama",
    blurb: "Custom Nikahnama booklets and ceremonial print.",
  },
  {
    slug: "favor-bags",
    label: "Favor Bags",
    group: "wedding",
    catalogDir: "favor-bags",
    blurb: "Wedding favor bags and guest gift packaging.",
  },
  {
    slug: "wax-seals-and-stamps",
    label: "Wax Seals & Stamps",
    group: "wedding",
    catalogDir: "wax-seals-and-stamps",
    blurb: "Wax seals, stamp kits, and invitation finishing.",
  },
  {
    slug: "acrylic-wedding-cards",
    label: "Acrylic Wedding Cards",
    group: "wedding",
    catalogDir: "acrylic-wedding-cards",
    blurb: "Clear and mirror acrylic wedding invitations.",
  },
  {
    slug: "budget-friendly-cards",
    label: "Budget Friendly Cards",
    group: "wedding",
    catalogDir: "budget-wedding-cards",
    blurb: "Affordable wedding card suites without compromising style.",
  },
  {
    slug: "premium-wedding-cards",
    label: "Premium Wedding Cards",
    group: "wedding",
    catalogDir: "premium-wedding-cards",
    blurb: "Luxury wedding stationery and full invitation suites.",
  },
  {
    slug: "menu-cards",
    label: "Menu Cards",
    group: "wedding",
    catalogDir: "menu-cards",
    blurb: "Reception and catering menu cards for wedding events.",
  },
  {
    slug: "bid-boxes",
    label: "Bid Boxes",
    group: "wedding",
    catalogDir: "bid-boxes",
    blurb: "Bid boxes and decorative presentation packaging.",
  },
  {
    slug: "acrylic-boxes",
    label: "Acrylic Boxes",
    group: "wedding",
    catalogDir: "acrylic",
    blurb: "Acrylic gift boxes for wedding favors and invites.",
  },
  {
    slug: "e-cards",
    label: "E-cards",
    group: "wedding",
    catalogDir: "e-cards",
    blurb: "Digital wedding cards and shareable invite designs.",
  },
  {
    slug: "luxury-envelopes",
    label: "Luxury Envelopes",
    group: "wedding",
    catalogDir: "luxury-envelopes",
    blurb: "Lined and foil envelopes for premium invitation suites.",
  },
  {
    slug: "polaroid",
    label: "Polaroid",
    group: "wedding",
    catalogDir: "polaroid",
    blurb: "Custom polaroid prints and wedding guest book cards.",
  },
  {
    slug: "corrugated-box",
    label: "Corrugated Box",
    group: "packaging",
    catalogDir: "corrugated-boxes",
    blurb: "Mailer and shipping corrugated boxes with print.",
  },
  {
    slug: "magnet-box",
    label: "Magnet Box",
    group: "packaging",
    catalogDir: "magnet-boxes",
    catalogImage: "07.jpg",
    blurb: "Rigid magnetic gift boxes for retail and corporate kits.",
  },
  {
    slug: "shopping-bags",
    label: "Shopping Bags",
    group: "packaging",
    catalogDir: "shopping-bags",
    blurb: "Boutique paper and laminated retail shopping bags.",
  },
  {
    slug: "labels",
    label: "Labels",
    group: "packaging",
    catalogDir: "labels",
    blurb: "Product labels, hang tags, and roll labels.",
  },
  {
    slug: "flyers",
    label: "Flyers",
    group: "packaging",
    catalogDir: "flyers",
    blurb: "Promotional flyers and handouts for campaigns.",
  },
  {
    slug: "stickers",
    label: "Stickers",
    group: "packaging",
    catalogDir: "stickers",
    blurb: "Die-cut stickers and branded vinyl labels.",
  },
];