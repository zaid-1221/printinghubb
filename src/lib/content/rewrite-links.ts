import type { PageId } from "./pages";
import { PRINTING_HUB_CONTACT as C, whatsAppQuoteUrl } from "./contact";

const SOCIAL_LINK_ATTRS =
  'target="_blank" rel="noopener noreferrer"';

const SOCIAL_ICON_INSTAGRAM =
  '<svg class="size-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>';

const SOCIAL_ICON_FACEBOOK =
  '<svg class="size-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>';

const SOCIAL_ICON_TIKTOK =
  '<svg class="size-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/></svg>';

/** Legacy prototype paths → Next.js routes (most specific paths first). */

/** Printing Hub collection handles → local routes until collection pages exist. */
const COLLECTION_ROUTE_MAP: Record<string, string> = {
  "business-corporate": "/services",
  "packaging-solutions": "/services",
  wedding: "/wedding-cards",
  "premium-wedding-cards": "/wedding-cards",
  pen: "/collections/pen",
  calendar: "/collections/calendar",
  notebook: "/collections/notebook",
  booklet: "/collections/booklet",
  wallet: "/collections/wallet",
  "business-cards": "/collections/business-cards",
  usb: "/collections/usb",
  keychain: "/collections/keychain",
  cap: "/collections/cap",
  bottle: "/collections/bottle",
  envelope: "/collections/envelope",
  "paper-bag": "/collections/paper-bag",
  nikahnama: "/collections/nikahnama",
  "favor-bags": "/collections/favor-bags",
  "wax-seals-and-stamps": "/collections/wax-seals-and-stamps",
  "acrylic-wedding-cards": "/collections/acrylic-wedding-cards",
  "budget-friendly-cards": "/collections/budget-friendly-cards",
  "menu-cards": "/collections/menu-cards",
  "bid-boxes": "/collections/bid-boxes",
  "acrylic-boxes": "/collections/acrylic-boxes",
  "e-cards": "/collections/e-cards",
  polaroid: "/collections/polaroid",
  "luxury-envelopes": "/collections/luxury-envelopes",
  "corrugated-box": "/collections/corrugated-box",
  "magnet-box": "/collections/magnet-box",
  "shopping-bags": "/collections/shopping-bags",
  labels: "/collections/labels",
  flyers: "/collections/flyers",
  stickers: "/collections/stickers",
  mugs: "/services",
};

function rewritePrintingHubNavPaths(html: string, pageId: PageId): string {
  let out = html;

  out = out.replace(/href="\/faq"/g, 'href="/faq"');
  out = out.replace(
    /href="\/contact-us"/g,
    `href="${C.whatsAppUrl}" ${SOCIAL_LINK_ATTRS}`,
  );
  out = out.replace(
    /href="\/quote"/g,
    `href="${C.whatsAppUrl}" ${SOCIAL_LINK_ATTRS}`,
  );
  out = out.replace(/href="\/terms-and-conditions"/g, 'href="/terms"');
  out = out.replace(/href="\/terms-conditions"/g, 'href="/terms"');

  for (const [handle, route] of Object.entries(COLLECTION_ROUTE_MAP)) {
    out = out.replace(
      new RegExp(`href="/collections/${handle}"`, "g"),
      `href="${route}"`,
    );
  }

  return out;
}

const LEGACY_PATH_MAP: Array<[string, string]> = [
  ["../homepage/Homepage.html#services", "/services"],
  ["../homepage/Homepage.html#portfolio", "/#portfolio"],
  ["../homepage/Homepage.html#why-us", "/about"],
  ["../homepage/Homepage.html#faq", "/faq"],
  ["../homepage/Homepage.html#", "/#"],
  ["../homepage/Homepage.html", "/"],
  ["../product-detail/ProductDetail.html", "/collections/cap"],
  ["../services/Services.html", "/services"],
  ["../all-categories/AllCategories.html", "/services"],
  ["../all-categories-services/AllCategoriesServices.html", "/services"],
  ["../category-wedding-cards/WeddingCards.html", "/wedding-cards"],
  ["../contact-us/ContactUs.html", C.whatsAppUrl],
  ["../contact/Contact.html", C.whatsAppUrl],
];

const CONTACT_NAV =
  /href="#footer"([^>]*>)\s*Contact\s*<\/a>/g;

const LEGAL_INFO_PAGE_IDS = new Set<PageId>(["privacy-policy", "terms", "faq"]);

function isLegalInfoPage(pageId: PageId): boolean {
  return LEGAL_INFO_PAGE_IDS.has(pageId);
}

/** Primary nav / drawer Contact → WhatsApp. */
function rewriteContactNavLinks(html: string): string {
  return html.replace(
    CONTACT_NAV,
    `href="${C.whatsAppUrl}" ${SOCIAL_LINK_ATTRS}$1Contact</a>`,
  );
}

/** Policy / terms / FAQ: quote anchors → email (no off-site WhatsApp CTAs). */
function rewriteLegalInfoPageLinks(html: string): string {
  return html
    .replace(/href="#contact-faq"/g, 'href="/faq"')
    .replace(
      /href="#contact-form-section"/g,
      `href="mailto:${C.email}"`,
    );
}

const QUOTE_CTA_HEADER_HREF =
  /href="(?:#(?:footer|quote-cta|final-quote-cta|wedding-bulk-cta|(?:[a-z0-9-]+-bulk-cta)|contact-form-section))"(?=[^>]*data-component-id="(?:button-primary|button-secondary|button-with-icon)")/g;

/** Header + drawer quote CTAs → WhatsApp (Printing Hub contact number). */
function rewriteContactCtas(html: string, pageId: PageId): string {
  if (isLegalInfoPage(pageId)) {
    return html;
  }

  let out = html.replace(
    QUOTE_CTA_HEADER_HREF,
    `href="${C.whatsAppUrl}" ${SOCIAL_LINK_ATTRS}`,
  );

  out = out.replace(
    /<a href="[^"]*"([^>]*class="[^"]*mt-gutter-sm inline-flex items-center justify-center px-gutter-lg[^"]*"[^>]*>)\s*Get a Quote\s*<\/a>/g,
    `<a href="${C.whatsAppUrl}" ${SOCIAL_LINK_ATTRS}$1Get a Quote</a>`,
  );

  return out;
}

const FEATURED_CAPABILITY_WA: Record<string, string> = {
  "Inquire About Packaging →": "Structural Packaging Design",
  "Request Finish Samples →": "Specialty Finishing / Finish Samples",
};

/** Services page: Featured Capabilities text links → WhatsApp with service context. */
function rewriteFeaturedCapabilityLinks(html: string, pageId: PageId): string {
  if (isLegalInfoPage(pageId)) {
    return html;
  }

  let out = html;
  for (const [label, topic] of Object.entries(FEATURED_CAPABILITY_WA)) {
    const escaped = label.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const pattern = new RegExp(
      `<a href="#final-quote-cta" class="font-label text-label-md text-primary-emphasis hover:text-on-surface transition-colors">${escaped}</a>`,
    );
    const url = whatsAppQuoteUrl(topic);
    out = out.replace(
      pattern,
      `<a href="${url}" ${SOCIAL_LINK_ATTRS} class="font-label text-label-md text-primary-emphasis hover:text-on-surface transition-colors">${label}</a>`,
    );
  }
  return out;
}

const PRODUCT_CARD_QUOTE_ANCHOR =
  /<a href="[^"]*" class="flex-1 inline-flex items-center justify-center px-gutter-sm py-2\.5 rounded-(?:sm|full) bg-primary[^"]*"[^>]*>\s*<span[^>]*>\s*Quote\s*<\/span>\s*<\/a>/;

/** Product grid Quote buttons (Details + Quote cards) → WhatsApp with product title. */
function rewriteProductCardQuoteLinks(html: string): string {
  return html.replace(
    /<article([^>]*)>([\s\S]*?)<\/article>/g,
    (full, articleAttrs, body) => {
      const quoteMatch = body.match(PRODUCT_CARD_QUOTE_ANCHOR);
      if (!quoteMatch) {
        return full;
      }
      const titleMatch = body.match(
        /<h3[^>]*data-design-text-token="title-md"[^>]*>([^<]+)<\/h3>/,
      );
      const url = whatsAppQuoteUrl(titleMatch?.[1]);
      const newQuote = quoteMatch[0].replace(
        /^<a href="[^"]*"/,
        `<a href="${url}" ${SOCIAL_LINK_ATTRS}`,
      );
      return `<article${articleAttrs}>${body.replace(quoteMatch[0], newQuote)}</article>`;
    },
  );
}

function rewriteBrandHomeLink(html: string, pageId: PageId): string {
  if (pageId === "homepage") {
    return html;
  }
  return html.replace(/href="#top"(?=[^>]*shrink-0)/g, 'href="/"');
}

/** Mega-menu rows identified by service thumbnail alt text. */
const MEGA_MENU_ALT_TO_ROUTE: Array<[string, string]> = [
  ['alt="Custom T-Shirts"', "/collections/cap"],
  ['alt="Custom Caps"', "/collections/cap"],
  ['alt="Wedding Cards"', "/wedding-cards"],
];

function rewriteMegaMenuLinks(html: string): string {
  let out = html;
  for (const [alt, route] of MEGA_MENU_ALT_TO_ROUTE) {
    const pattern = new RegExp(
      `href="#(?:services|all-categories)"([^>]*>[\\s\\S]*?${alt.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`,
      "g",
    );
    out = out.replace(pattern, `href="${route}"$1`);
    const servicesHrefPattern = new RegExp(
      `href="/services"([^>]*>[\\s\\S]*?${alt.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`,
      "g",
    );
    out = out.replace(servicesHrefPattern, `href="${route}"$1`);
  }

  out = out.replace(
    /href="#(?:services|all-categories)"([^>]*>\s*<span class="font-label text-label-md text-primary-emphasis">View All Services)/g,
    'href="/services"$1',
  );

  return out;
}

const SERVICE_CARD_TARGETS: Array<[string, string]> = [
  ["Custom T-Shirts", "/collections/cap"],
  ["Custom Caps", "/collections/cap"],
  ["Business Cards", "/services"],
  ["Packaging Boxes", "/services"],
  ["Stickers &amp; Labels", "/services"],
  ["Custom Bags", "/services"],
  ["Flyers &amp; Brochures", "/services"],
  ["Promotional Merch", "/services"],
];

function rewriteHomepageServiceCards(html: string): string {
  let out = html;
  for (const [title, route] of SERVICE_CARD_TARGETS) {
    const pattern = new RegExp(
      `(<a href="#(?:featured-products|services)"[^>]*>[\\s\\S]*?<h3[^>]*>${title}</h3>)`,
      "g",
    );
    out = out.replace(pattern, (block) =>
      block.replace(
        /href="#(?:featured-products|services)"/,
        `href="${route}"`,
      ),
    );
  }
  return out;
}

function rewriteFeaturedProductDetails(html: string): string {
  return html.replace(
    /(<article[^>]*>[\s\S]*?Organic Cotton Tee[\s\S]*?<a href="#quote-cta"[^>]*>\s*<span[^>]*>Details)/g,
    (block) => block.replace('href="#quote-cta"', 'href="/collections/cap"'),
  );
}

function rewriteCategoryGridLinks(html: string): string {
  let out = html;

  out = out.replace(
    /(<a href="#final-quote-cta"[^>]*class="cat-card[^"]*"[^>]*>[\s\S]*?Explore Caps)/g,
    (block) => block.replace('href="#final-quote-cta"', 'href="/collections/cap"'),
  );

  out = out.replace(
    /(<a href="#final-quote-cta"[^>]*class="cat-card[^"]*"[^>]*>[\s\S]*?Wedding)/gi,
    (block) => block.replace('href="#final-quote-cta"', 'href="/wedding-cards"'),
  );

  return out;
}

function rewriteGlobalServiceAnchors(html: string, pageId: PageId): string {
  if (pageId === "homepage") {
    let out = html;
    out = out.replace(
      /href="#services"(?=[^>]*Browse Full Catalog)/g,
      'href="/services"',
    );
    out = out.replace(
      /href="#services"(?=[^>]*class="font-label text-label-lg text-on-surface-variant py-1)/g,
      'href="/services"',
    );
    return out;
  }

  return html.replace(/href="#services"/g, 'href="/services"');
}

/** Footer “Printing Services” column — link text → collection route. */
const FOOTER_PRINTING_SERVICE_LINKS: Array<[string, string]> = [
  ["Custom T-Shirts &amp; Caps", "/collections/cap"],
  ["Custom Packaging Boxes", "/collections/corrugated-box"],
  ["Business Cards", "/collections/business-cards"],
  ["Stickers &amp; Labels", "/collections/stickers"],
  ["Custom Shopping Bags", "/collections/shopping-bags"],
  ["Flyers &amp; Promotional Merch", "/collections/flyers"],
];

function rewriteFooterServiceLinks(html: string): string {
  let out = html;

  for (const [label, route] of FOOTER_PRINTING_SERVICE_LINKS) {
    const escaped = label.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    out = out.replace(
      new RegExp(`href="[^"]*"(?=[^>]*>${escaped})`, "g"),
      `href="${route}"`,
    );
  }

  out = out.replace(
    /href="#all-categories"(?=[^>]*>Wedding)/gi,
    'href="/wedding-cards"',
  );
  out = out.replace(/href="#all-categories"/g, 'href="/services"');
  return out;
}

/** Footer Quick Navigation: services catalog, about page, WhatsApp quote; drop portfolio link. */
function rewriteFooterQuickNav(html: string): string {
  let out = html;

  out = out.replace(
    /\s*<a href="(?:#portfolio|\/#portfolio|\.\.\/homepage\/Homepage\.html#portfolio)"[^>]*class="font-body text-body-sm[^"]*"[^>]*>\s*Our Work\s*<\/a>/g,
    "",
  );

  out = out.replace(
    /(<h3 class="font-title text-title-sm uppercase tracking-wider text-on-surface mb-1">Quick Navigation<\/h3>\s*<a href="[^"]*"[^>]*>\s*Home\s*<\/a>\s*)<a href="#services"(?=[^>]*>\s*Services\s*<\/a>)/,
    '$1<a href="/services"',
  );

  out = out.replace(
    /(<h3 class="font-title text-title-sm uppercase tracking-wider text-on-surface mb-1">Quick Navigation<\/h3>[\s\S]*?<a href=")[^"]*("[^>]*class="font-body text-body-sm[^"]*"[^>]*>\s*About Us\s*<\/a>)/,
    '$1/about$2',
  );

  out = out.replace(
    /(<h3 class="font-title text-title-sm uppercase tracking-wider text-on-surface mb-1">Quick Navigation<\/h3>[\s\S]*?<a href=")[^"]*("[^>]*class="font-body text-body-sm[^"]*"[^>]*>\s*Get a Quote\s*<\/a>)/,
    `$1${C.whatsAppUrl}" ${SOCIAL_LINK_ATTRS}$2`,
  );

  return out;
}

function rewriteLegalFooterLinks(html: string): string {
  return html
    .replace(
      /<a href="#footer" class="hover:text-on-surface transition-colors">Privacy Policy<\/a>/g,
      '<a href="/privacy-policy" class="hover:text-on-surface transition-colors">Privacy Policy</a>',
    )
    .replace(
      /<a href="#footer" class="hover:text-on-surface transition-colors">Terms &amp; Conditions<\/a>/g,
      '<a href="/terms" class="hover:text-on-surface transition-colors">Terms &amp; Conditions</a>',
    );
}

function stripWhatsAppLinks(html: string): string {
  const escaped = C.whatsAppUrl.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return html.replace(
    new RegExp(`href="${escaped}[^"]*"`, "g"),
    `href="mailto:${C.email}"`,
  );
}

function rewriteContactDetails(html: string, pageId: PageId): string {
  let out = html;
  const allowWhatsAppCtas = !isLegalInfoPage(pageId);

  out = out.replace(/\[Email Placeholder\]/g, C.email);
  out = out.replace(/\[Phone Number Placeholder\]/g, C.phoneDisplay);
  out = out.replace(/\[WhatsApp Link Placeholder\]/g, C.phoneDisplay);
  out = out.replace(/\[Footer Address Placeholder\]/g, C.address);
  out = out.replace(
    /\[Monday – Friday: 9:00 AM – 6:00 PM Placeholder\]/g,
    C.businessHours.weekdays,
  );
  out = out.replace(
    /\[Saturday: 10:00 AM – 3:00 PM Placeholder\]/g,
    C.businessHours.saturday,
  );

  out = out.replace(
    /<p class="font-body text-body-sm text-on-surface-variant flex items-center gap-gutter-xs">\s*<span class="material-symbols-outlined text-\[16px\] text-primary-emphasis" aria-hidden="true">mail<\/span>\s*<span>[^<]*<\/span>\s*<\/p>/g,
    `<a href="mailto:${C.email}" class="font-body text-body-sm text-on-surface-variant hover:text-on-surface flex items-center gap-gutter-xs transition-colors"><span class="material-symbols-outlined text-[16px] text-primary-emphasis" aria-hidden="true">mail</span><span>${C.email}</span></a>`,
  );

  out = out.replace(
    /<p class="font-body text-body-sm text-on-surface-variant flex items-center gap-gutter-xs">\s*<span class="material-symbols-outlined text-\[16px\] text-primary-emphasis" aria-hidden="true">call<\/span>\s*<span>[^<]*<\/span>\s*<\/p>/g,
    `<a href="tel:${C.phoneTel}" class="font-body text-body-sm text-on-surface-variant hover:text-on-surface flex items-center gap-gutter-xs transition-colors"><span class="material-symbols-outlined text-[16px] text-primary-emphasis" aria-hidden="true">call</span><span>${C.phoneDisplay}</span></a>`,
  );

  out = out.replace(
    /\[Office Address Placeholder — Street, Suite, City, Country\]/g,
    C.address,
  );
  out = out.replace(
    /\[Office Address Placeholder — Replace with interactive Google Maps iframe\]/g,
    C.address,
  );
  out = out.replace(
    /\[Google Maps Embed Placeholder\]/g,
    `<a href="${C.mapsSearchUrl}" class="text-primary-emphasis hover:text-on-surface underline" ${SOCIAL_LINK_ATTRS}>View on Google Maps</a>`,
  );

  if (allowWhatsAppCtas) {
    out = out.replace(
      /<a href="#contact-form-section"([^>]*)>\s*<span class="material-symbols-outlined[^>]*>chat<\/span>\s*<span>[^<]*<\/span>\s*<\/a>/gi,
      `<a href="${C.whatsAppUrl}" ${SOCIAL_LINK_ATTRS}$1><span class="material-symbols-outlined text-[16px] text-primary-emphasis" aria-hidden="true">chat</span><span>${C.phoneDisplay}</span></a>`,
    );

    out = out.replace(
      /(<a\b[^>]*class="[^"]*font-label[^"]*text-label-md[^"]*text-primary-emphasis[^"]*"[^>]*href=")#contact-form-section(")/g,
      `$1${C.whatsAppUrl}" ${SOCIAL_LINK_ATTRS}$2`,
    );
  }

  out = out.replace(
    /<a href="#footer"([^>]*class="[^"]*font-body text-body-sm[^"]*"[^>]*)>\s*<span class="material-symbols-outlined[^>]*>location_on<\/span>\s*<span>[^<]*<\/span>\s*<\/a>/gi,
    `<a href="${C.mapsSearchUrl}" ${SOCIAL_LINK_ATTRS}$1><span class="material-symbols-outlined text-[16px] text-primary-emphasis shrink-0 mt-0.5" aria-hidden="true">location_on</span><span>${C.address}</span></a>`,
  );

  out = out.replace(
    /<a\b([^>]*?)href="#footer"([^>]*aria-label="Instagram"[^>]*)>\s*<span class="font-label[^"]*">IG<\/span>\s*<\/a>/g,
    (_match, pre: string, post: string) =>
      `<a${pre}href="${C.social.instagram}" ${SOCIAL_LINK_ATTRS}${post}>${SOCIAL_ICON_INSTAGRAM}</a>`,
  );
  out = out.replace(
    /<a\b([^>]*?)href="#footer"([^>]*aria-label="LinkedIn"[^>]*)>\s*<span class="font-label[^"]*">IN<\/span>\s*<\/a>/g,
  (_match, pre: string, post: string) =>
    `<a${pre}href="${C.social.facebook}" ${SOCIAL_LINK_ATTRS}${post.replace(
      /\s*aria-label="LinkedIn"/,
      ' aria-label="Facebook"',
    )}>${SOCIAL_ICON_FACEBOOK}</a>`,
  );
  out = out.replace(
    /<a\b([^>]*?)href="#footer"([^>]*aria-label="Pinterest"[^>]*)>\s*<span class="font-label[^"]*">PT<\/span>\s*<\/a>/g,
  (_match, pre: string, post: string) =>
    `<a${pre}href="${C.social.tiktok}" ${SOCIAL_LINK_ATTRS}${post.replace(
      /\s*aria-label="Pinterest"/,
      ' aria-label="TikTok"',
    )}>${SOCIAL_ICON_TIKTOK}</a>`,
  );

  return out;
}

export function rewritePageLinks(html: string, pageId: PageId): string {
  let out = html;
  out = out.replace(
    /href="\/contact"/g,
    `href="${C.whatsAppUrl}" ${SOCIAL_LINK_ATTRS}`,
  );
  out = out.replace(/\.\.\/\.\.\/images\//g, "/images/");
  for (const [from, to] of LEGACY_PATH_MAP) {
    out = out.split(from).join(to);
  }

  out = rewriteContactNavLinks(out);
  out = rewriteContactCtas(out, pageId);
  out = rewriteFeaturedCapabilityLinks(out, pageId);
  out = rewriteProductCardQuoteLinks(out);
  out = rewritePrintingHubNavPaths(out, pageId);
  out = rewriteBrandHomeLink(out, pageId);
  out = rewriteMegaMenuLinks(out);
  out = rewriteFooterServiceLinks(out);
  out = rewriteGlobalServiceAnchors(out, pageId);

  if (pageId === "homepage") {
    out = rewriteHomepageServiceCards(out);
    out = rewriteFeaturedProductDetails(out);
  }

  if (pageId === "services") {
    out = rewriteCategoryGridLinks(out);
  }

  if (isLegalInfoPage(pageId)) {
    out = rewriteLegalInfoPageLinks(out);
  }

  out = rewriteContactDetails(out, pageId);

  if (isLegalInfoPage(pageId)) {
    out = rewriteLegalInfoPageLinks(out);
    out = stripWhatsAppLinks(out);
  }

  out = rewriteLegalFooterLinks(out);
  out = rewriteFooterQuickNav(out);

  return out;
}