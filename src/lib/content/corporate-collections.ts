/** Business Corporate collection catalog (pen-style listing pages). */

import {
  HUB_CORPORATE_PRODUCTS,
  type HubCorporateProduct,
} from "./corporate-products-hub";

export const CORPORATE_COLLECTION_SLUGS = [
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
] as const;

export type CorporateCollectionSlug = (typeof CORPORATE_COLLECTION_SLUGS)[number];

export function isCorporateCollectionSlug(
  slug: string,
): slug is CorporateCollectionSlug {
  return (CORPORATE_COLLECTION_SLUGS as readonly string[]).includes(slug);
}

export const CORPORATE_NAV_LABELS: Record<CorporateCollectionSlug, string> = {
  pen: "Pen",
  calendar: "Calendar",
  notebook: "Notebook",
  booklet: "Booklet",
  wallet: "Wallet",
  "business-cards": "Business Cards",
  usb: "USB",
  keychain: "Keychain",
  cap: "Cap",
  bottle: "Bottle",
  envelope: "Envelope",
  "paper-bag": "Paper Bag",
};

export type CorporateProduct = {
  cat: string;
  pop: number;
  price: string;
  title: string;
  priceLabel: string;
  description: string;
  image: string;
  alt: string;
  /** Printing Hub product handle → `/products/{handle}` detail page. */
  handle?: string;
};

export type CorporateCollection = {
  slug: CorporateCollectionSlug;
  title: string;
  description: string;
  filterTitle: string;
  filterBlurb: string;
  itemKindPlural: string;
  gridTitle: string;
  filters: Array<{ id: string; label: string }>;
  products: CorporateProduct[];
  bulkHeadline: string;
  bulkBlurb: string;
  faqTag: string;
  faqs: Array<{ question: string; answer: string }>;
  footerServiceLabel: string;
};

function productsFor(items: readonly HubCorporateProduct[]): CorporateProduct[] {
  return items.map((item, index) => ({ ...item, pop: index + 1 }));
}

export const CORPORATE_COLLECTIONS: Record<
  CorporateCollectionSlug,
  CorporateCollection
> = {
  pen: {
    slug: "pen",
    title: "Custom Printed Pens — Printing Hub",
    description:
      "Personalized pens with logo, name, and message — pad print, screen print, and digital print. Metal engraved ballpoint, sleek twist-action, grip, executive, inkjet, and soft-touch styles.",
    filterTitle: "Pen Styles & Finishes",
    filterBlurb:
      "Filter by metal engraved, ballpoint, or executive styles — same lineup as Printing Hub.",
    itemKindPlural: "Pen Styles",
    gridTitle: "All Pen Styles",
    filters: [
      { id: "all", label: "All Styles" },
      { id: "metal", label: "Metal Engraved" },
      { id: "ballpoint", label: "Ballpoint & Grip" },
      { id: "executive", label: "Executive" },
    ],
    products: productsFor(HUB_CORPORATE_PRODUCTS["pen"]),
    bulkHeadline: "Need Pens for an Event or Office Rollout?",
    bulkBlurb:
      "Mix metal engraved, executive, grip, twist-action, and soft-touch ballpoints — one quote, artwork check, and nationwide delivery.",
    faqTag: "Pen Printing Guide",
    faqs: [
      {
        question: "What is the minimum order for custom pens?",
        answer:
          "Single-name pens start at one piece. Logo and bulk promotional orders typically begin at 50 units — share your quantity on WhatsApp for the best rate.",
      },
      {
        question: "Can you print or engrave our company logo?",
        answer:
          "Yes. Send your vector logo or artwork on WhatsApp. We offer UV print on plastic and metal barrels, plus laser engraving on executive and wooden pens.",
      },
      {
        question: "How long does pen printing take?",
        answer:
          "Most pen orders ship in 1–2 working days after design approval. Large bulk jobs may need 3–5 days depending on style and quantity.",
      },
    ],
    footerServiceLabel: "Custom Pens",
  },

  calendar: {
    slug: "calendar",
    title: "Custom Branded Calendars — Printing Hub",
    description:
      "Desk calendars, wall planners, and corporate calendar gifts with logo printing and foil accents for year-round brand visibility.",
    filterTitle: "Calendar Types & Formats",
    filterBlurb: "Filter by desk, wall, or premium executive calendar styles.",
    itemKindPlural: "Calendar Styles",
    gridTitle: "All Calendar Styles",
    filters: [
      { id: "all", label: "All Styles" },
      { id: "desk", label: "Desk & Tabletop" },
      { id: "wall", label: "Wall & Poster" },
      { id: "gift", label: "Gift & Executive" },
    ],
    products: productsFor(HUB_CORPORATE_PRODUCTS["calendar"]),
    bulkHeadline: "Planning Year-End Client Calendars?",
    bulkBlurb:
      "Bundle desk, wall, and executive formats with unified artwork — artwork check, proofing, and nationwide bulk shipping in one order.",
    faqTag: "Calendar Printing Guide",
    faqs: [
      {
        question: "When should we order corporate calendars?",
        answer:
          "Order before Q4 for year-end gifting. Rush production is available for approved artwork with 5–7 working day turnaround on most formats.",
      },
      {
        question: "Can you print on every month page?",
        answer:
          "Yes. We can place logos, contact details, or product highlights on monthly spreads or reserve a dedicated brand panel each month.",
      },
      {
        question: "What file format do you need?",
        answer:
          "PDF or AI with 3mm bleed. Share high-resolution photos or we can adapt your existing brand guidelines pack.",
      },
    ],
    footerServiceLabel: "Custom Calendars",
  },

  notebook: {
    slug: "notebook",
    title: "Custom Branded Notebooks — Printing Hub",
    description:
      "Wire-bound notebooks, perfect-bound journals, and softcover diaries with embossed or printed covers for teams and events.",
    filterTitle: "Notebook Styles",
    filterBlurb: "Filter by binding, cover finish, or executive journal options.",
    itemKindPlural: "Notebook Styles",
    gridTitle: "All Notebook Styles",
    filters: [
      { id: "all", label: "All Styles" },
      { id: "wire", label: "Wire-O & Spiral" },
      { id: "soft", label: "Softcover" },
      { id: "exec", label: "Executive" },
    ],
    products: productsFor(HUB_CORPORATE_PRODUCTS["notebook"]),
    bulkHeadline: "Notebooks for Conferences or Onboarding Kits?",
    bulkBlurb:
      "Match cover colors to brand palettes, add custom inside pages, and ship mixed sizes under one corporate purchase order.",
    faqTag: "Notebook Printing Guide",
    faqs: [
      {
        question: "What is the typical MOQ for notebooks?",
        answer:
          "Softcover runs start around 50 units. Executive journals often begin at 25 pieces with foil or deboss options.",
      },
      {
        question: "Can you print inside covers?",
        answer:
          "Yes. We can add welcome messages, SOP summaries, or conversion tables on the inside front and back covers.",
      },
      {
        question: "Do you supply ruled, dotted, or blank pages?",
        answer:
          "All three. Specify line spacing or choose our standard 80gsm cream ruled stock.",
      },
    ],
    footerServiceLabel: "Custom Notebooks",
  },

  booklet: {
    slug: "booklet",
    title: "Custom Booklets & Brochures — Printing Hub",
    description:
      "Saddle-stitched booklets, perfect-bound catalogs, and sales literature with crisp color reproduction and folding options.",
    filterTitle: "Booklet Formats",
    filterBlurb: "Filter by saddle-stitch, perfect bind, or pocket-size booklets.",
    itemKindPlural: "Booklet Styles",
    gridTitle: "All Booklet Styles",
    filters: [
      { id: "all", label: "All Formats" },
      { id: "saddle", label: "Saddle Stitch" },
      { id: "perfect", label: "Perfect Bind" },
      { id: "pocket", label: "Pocket Size" },
    ],
    products: productsFor(HUB_CORPORATE_PRODUCTS["booklet"]),
    bulkHeadline: "Need Sales Booklets for a Product Launch?",
    bulkBlurb:
      "From short runs for pitches to thousand-copy mailers — we handle imposition, proofing, and binding in-house.",
    faqTag: "Booklet Printing Guide",
    faqs: [
      {
        question: "How many pages can a saddle-stitched booklet have?",
        answer:
          "Multiples of 4 up to 48 pages on standard stock. Thicker papers reduce the maximum page count.",
      },
      {
        question: "Can you match brand Pantone colors?",
        answer:
          "Yes. We run calibrated proofs and can hit spot colors on covers and key inside spreads.",
      },
      {
        question: "Do you offer design layout help?",
        answer:
          "Share your copy deck or ask us to adapt existing InDesign files — prepress review is included.",
      },
    ],
    footerServiceLabel: "Custom Booklets",
  },

  wallet: {
    slug: "wallet",
    title: "Custom Card Wallets & Sleeves — Printing Hub",
    description:
      "Printed card wallets, VIP pass holders, and document sleeves for loyalty programs, events, and corporate IDs.",
    filterTitle: "Wallet & Sleeve Styles",
    filterBlurb: "Filter by PVC, paper, or premium gift wallet options.",
    itemKindPlural: "Wallet Styles",
    gridTitle: "All Wallet Styles",
    filters: [
      { id: "all", label: "All Styles" },
      { id: "pvc", label: "PVC & Plastic" },
      { id: "paper", label: "Paper Board" },
      { id: "gift", label: "Gift Wallets" },
    ],
    products: productsFor(HUB_CORPORATE_PRODUCTS["wallet"]),
    bulkHeadline: "Card Wallets for a Loyalty or Membership Rollout?",
    bulkBlurb:
      "Pair wallets with business cards, inserts, and fulfillment packaging — kitted and ready to ship to branches.",
    faqTag: "Wallet Printing Guide",
    faqs: [
      {
        question: "Can wallets hold multiple cards?",
        answer:
          "Yes. Specify pocket count and card dimensions — we die-cut to fit standard or custom card sizes.",
      },
      {
        question: "Are PVC wallets reusable?",
        answer:
          "PVC sleeves are durable for multi-use IDs. Paper wallets are ideal for single-event or mailer kits.",
      },
      {
        question: "Can you kit cards inside wallets?",
        answer:
          "We can insert printed cards, leaflets, and scratch panels before shrink-wrapping for delivery.",
      },
    ],
    footerServiceLabel: "Card Wallets",
  },

  "business-cards": {
    slug: "business-cards",
    title: "Custom Business Cards — Printing Hub",
    description:
      "Premium business cards with spot UV, foil, emboss, and textured stocks for professional first impressions.",
    filterTitle: "Card Stocks & Finishes",
    filterBlurb: "Filter by standard, premium foil, or textured specialty cards.",
    itemKindPlural: "Card Styles",
    gridTitle: "All Business Card Styles",
    filters: [
      { id: "all", label: "All Finishes" },
      { id: "standard", label: "Standard" },
      { id: "foil", label: "Foil & Spot UV" },
      { id: "texture", label: "Textured" },
    ],
    products: productsFor(HUB_CORPORATE_PRODUCTS["business-cards"]),
    bulkHeadline: "Fresh Cards for Your Whole Team?",
    bulkBlurb:
      "Upload a spreadsheet of names and titles — we impose, print, and cut with consistent color across every employee.",
    faqTag: "Business Card Guide",
    faqs: [
      {
        question: "What size cards do you print?",
        answer:
          "Standard 90×50mm and US 3.5×2 inches. Custom die sizes available for mini or square cards.",
      },
      {
        question: "How fast can business cards ship?",
        answer:
          "Standard matte jobs often ship in 1–2 working days after PDF approval. Foil jobs may need 3–4 days.",
      },
      {
        question: "Can each employee have unique details?",
        answer:
          "Yes. Variable data printing from CSV or Excel is included for team bundles.",
      },
    ],
    footerServiceLabel: "Business Cards",
  },

  usb: {
    slug: "usb",
    title: "Custom Branded USB Drives — Printing Hub",
    description:
      "Logo-printed USB flash drives, wooden USB gifts, and pre-loaded data sticks for press kits and sales teams.",
    filterTitle: "USB Styles & Capacities",
    filterBlurb: "Filter by classic stick, card USB, or premium gift styles.",
    itemKindPlural: "USB Styles",
    gridTitle: "All USB Styles",
    filters: [
      { id: "all", label: "All Styles" },
      { id: "classic", label: "Classic Stick" },
      { id: "card", label: "Card USB" },
      { id: "gift", label: "Gift Edition" },
    ],
    products: productsFor(HUB_CORPORATE_PRODUCTS["usb"]),
    bulkHeadline: "USB Drives for Press Kits or Dealer Training?",
    bulkBlurb:
      "Choose capacity, upload master folders for duplication, and add printed sleeves or boxes in the same shipment.",
    faqTag: "USB Branding Guide",
    faqs: [
      {
        question: "Can you pre-load files on every drive?",
        answer:
          "Yes. Provide a folder structure or ZIP archive and we verify checksums before packing.",
      },
      {
        question: "Which USB capacities are available?",
        answer: "8GB, 16GB, 32GB, and 64GB are standard. Other sizes on request.",
      },
      {
        question: "How is the logo applied?",
        answer:
          "Pad print for plastics, laser engraving for metal and wood, and CMYK for card USB bodies.",
      },
    ],
    footerServiceLabel: "Branded USB Drives",
  },

  keychain: {
    slug: "keychain",
    title: "Custom Promotional Keychains — Printing Hub",
    description:
      "Metal, leather, and acrylic keychains with laser engraving or full-color print for events and retail add-ons.",
    filterTitle: "Keychain Styles",
    filterBlurb: "Filter by metal, leather tag, or acrylic charm styles.",
    itemKindPlural: "Keychain Styles",
    gridTitle: "All Keychain Styles",
    filters: [
      { id: "all", label: "All Styles" },
      { id: "metal", label: "Metal" },
      { id: "leather", label: "Leather Tag" },
      { id: "acrylic", label: "Acrylic" },
    ],
    products: productsFor(HUB_CORPORATE_PRODUCTS["keychain"]),
    bulkHeadline: "Keychains for an Event Giveaway?",
    bulkBlurb:
      "Low MOQ on acrylic, bulk savings on metal, and optional individual poly bags for handouts.",
    faqTag: "Keychain Guide",
    faqs: [
      {
        question: "What is the minimum order?",
        answer:
          "Acrylic charms from 50 units. Metal engraving often starts at 25 pieces depending on shape.",
      },
      {
        question: "Can you match a custom shape?",
        answer:
          "Send vector outlines for die-cut acrylic or stamped metal blanks.",
      },
      {
        question: "Do you supply gift packaging?",
        answer: "Yes — kraft pouches, backing cards, and branded boxes are available.",
      },
    ],
    footerServiceLabel: "Custom Keychains",
  },

  cap: {
    slug: "cap",
    title: "Custom Embroidered Caps — Printing Hub",
    description:
      "Structured and unstructured caps with embroidery, patches, or flat bill prints for teams and promotions.",
    filterTitle: "Cap Styles",
    filterBlurb: "Filter by structured, dad cap, or trucker mesh options.",
    itemKindPlural: "Cap Styles",
    gridTitle: "All Cap Styles",
    filters: [
      { id: "all", label: "All Styles" },
      { id: "structured", label: "Structured" },
      { id: "dad", label: "Dad Cap" },
      { id: "trucker", label: "Trucker" },
    ],
    products: productsFor(HUB_CORPORATE_PRODUCTS["cap"]),
    bulkHeadline: "Caps for a Team Kit or Brand Drop?",
    bulkBlurb:
      "Mix sizes, thread colors, and placement guides — we send sew-out proofs before production.",
    faqTag: "Cap Embroidery Guide",
    faqs: [
      {
        question: "Do you provide digitized embroidery files?",
        answer:
          "Yes. Send your logo and we create a sew file with stitch count estimate for approval.",
      },
      {
        question: "What is the cap order minimum?",
        answer: "Most embroidered caps start at 12 pieces per colorway.",
      },
      {
        question: "Can you add patches instead of direct embroidery?",
        answer:
          "Woven or PVC patches can be stitched or heat-applied — ask for swatch photos.",
      },
    ],
    footerServiceLabel: "Custom Caps",
  },

  bottle: {
    slug: "bottle",
    title: "Custom Branded Bottles — Printing Hub",
    description:
      "Stainless steel, sports, and glass water bottles with laser marking or wrap printing for corporate wellness gifts.",
    filterTitle: "Bottle Types",
    filterBlurb: "Filter by stainless, sports squeeze, or glass bottle styles.",
    itemKindPlural: "Bottle Styles",
    gridTitle: "All Bottle Styles",
    filters: [
      { id: "all", label: "All Types" },
      { id: "steel", label: "Stainless Steel" },
      { id: "sport", label: "Sports" },
      { id: "glass", label: "Glass" },
    ],
    products: productsFor(HUB_CORPORATE_PRODUCTS["bottle"]),
    bulkHeadline: "Wellness Bottles for Staff or Gym Partners?",
    bulkBlurb:
      "Pack per employee name labels or branch codes — we QC engravings and leak-test every insulated unit.",
    faqTag: "Bottle Branding Guide",
    faqs: [
      {
        question: "Is laser engraving dishwasher safe?",
        answer:
          "Yes on steel bodies. Avoid dishwashers on printed sport bottles — hand wash recommended.",
      },
      {
        question: "Can bottles be boxed individually?",
        answer:
          "Kraft or full-color retail boxes with tissue and thank-you cards are available.",
      },
      {
        question: "What colors can steel bottles be powder coated?",
        answer:
          "Matte black, white, navy, and custom Pantone matches on orders above 48 units.",
      },
    ],
    footerServiceLabel: "Custom Bottles",
  },

  envelope: {
    slug: "envelope",
    title: "Custom Printed Envelopes — Printing Hub",
    description:
      "Corporate envelopes, invitation envelopes, and specialty liners with logo flaps and custom sizes.",
    filterTitle: "Envelope Styles",
    filterBlurb: "Filter by commercial, invitation, or padded mailer styles.",
    itemKindPlural: "Envelope Styles",
    gridTitle: "All Envelope Styles",
    filters: [
      { id: "all", label: "All Styles" },
      { id: "commercial", label: "Commercial" },
      { id: "invite", label: "Invitation" },
      { id: "padded", label: "Padded" },
    ],
    products: productsFor(HUB_CORPORATE_PRODUCTS["envelope"]),
    bulkHeadline: "Envelopes Matching Your Letterhead Suite?",
    bulkBlurb:
      "Coordinate paper weights, flap shapes, and window positions with business cards and stationery.",
    faqTag: "Envelope Printing Guide",
    faqs: [
      {
        question: "Can you print on the inside of envelopes?",
        answer:
          "Yes. Liners and inside flap messaging are popular for invitations and premium mailers.",
      },
      {
        question: "Do you offer custom sizes?",
        answer:
          "Any flat size with die-cut flap options — share finished dimensions for a template.",
      },
      {
        question: "Are envelopes mailable with inkjet addresses?",
        answer:
          "We leave clear zones for addressing or print variable addresses during fulfillment.",
      },
    ],
    footerServiceLabel: "Custom Envelopes",
  },

  "paper-bag": {
    slug: "paper-bag",
    title: "Custom Paper Bags — Printing Hub",
    description:
      "Kraft and laminated paper bags with rope handles, ribbon ties, and full-color branding for retail and events.",
    filterTitle: "Paper Bag Styles",
    filterBlurb: "Filter by kraft, laminated, or luxury rope-handle bags.",
    itemKindPlural: "Bag Styles",
    gridTitle: "All Paper Bag Styles",
    filters: [
      { id: "all", label: "All Styles" },
      { id: "kraft", label: "Kraft" },
      { id: "laminate", label: "Laminated" },
      { id: "luxury", label: "Luxury" },
    ],
    products: productsFor(HUB_CORPORATE_PRODUCTS["paper-bag"]),
    bulkHeadline: "Retail Bags for a Store Opening?",
    bulkBlurb:
      "Specify GSM, handle type, and print coverage — we send folded samples before the full production run.",
    faqTag: "Paper Bag Guide",
    faqs: [
      {
        question: "What sizes are most popular?",
        answer:
          "Small boutique, medium retail, and large grocery formats — or fully custom flat dimensions.",
      },
      {
        question: "Can bags be made with recycled content?",
        answer:
          "Yes. Kraft stocks from 80–120gsm post-consumer fiber are available.",
      },
      {
        question: "How are handles attached?",
        answer:
          "Twisted paper, flat paper, cotton rope, or ribbon — reinforced with internal knots.",
      },
    ],
    footerServiceLabel: "Custom Paper Bags",
  },
};