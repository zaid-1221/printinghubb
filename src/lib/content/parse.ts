import type { PageId } from "./pages";
import { injectBrandLogo } from "./brand-logo-html";
import { injectBrandMarquee } from "./brand-marquee-html";
import { injectFaqPageSection, injectHomeFaqSection } from "./faq-html";
import { injectHomepageCatalogSections } from "./homepage-catalog-html";
import { rewritePageLinks } from "./rewrite-links";

export type ParsedPage = {
  title: string;
  description: string;
  bodyClass: string;
  html: string;
  scripts: string[];
};

function decodeEntities(value: string): string {
  return value
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");
}

/** Strips obsolete data-* markers left on imported static HTML. */
function stripImportedHtmlMetadata(html: string): string {
  return html.replace(/\s+data-stitch-[a-z0-9-]+="[^"]*"/gi, "");
}

const HERO_IMG_HINT = /hero_showcase|about-hero\.jpg|product_tee\.jpg/i;

/**
 * Portable img attrs (no next/image) so Vercel and Hostinger static hosts both benefit.
 * LCP candidates get eager + high fetch priority; everything else is lazy.
 */
function optimizeContentImages(html: string): string {
  return html.replace(/<img\b([^>]*)>/gi, (_full, attrs: string) => {
    let next = attrs;
    const srcMatch = next.match(/\bsrc=["']([^"']+)["']/i);
    const src = srcMatch?.[1] ?? "";
    const isHero =
      HERO_IMG_HINT.test(src) ||
      /\bid=["']main-product-image["']/i.test(next);
    const isBrandChrome =
      /\bbrand-logo\b/.test(next) || /printing-hub-logo/i.test(src);

    if (isHero) {
      if (!/\bloading=/i.test(next)) next += ' loading="eager"';
      if (!/\bfetchpriority=/i.test(next)) next += ' fetchpriority="high"';
      if (!/\bdecoding=/i.test(next)) next += ' decoding="async"';
    } else if (isBrandChrome) {
      if (!/\bloading=/i.test(next)) next += ' loading="eager"';
      if (!/\bdecoding=/i.test(next)) next += ' decoding="async"';
    } else {
      if (!/\bloading=/i.test(next)) next += ' loading="lazy"';
      if (!/\bdecoding=/i.test(next)) next += ' decoding="async"';
    }

    return `<img${next}>`;
  });
}

export function parsePageHtml(raw: string, pageId: PageId): ParsedPage {
  const titleMatch = raw.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  const descriptionMatch = raw.match(
    /<meta[^>]*name=["']description["'][^>]*content=["']([^"']*)["']/i,
  );
  const bodyMatch = raw.match(/<body[^>]*>([\s\S]*)<\/body>/i);
  const bodyClassMatch = raw.match(/<body[^>]*class=["']([^"']*)["']/i);

  let html = bodyMatch?.[1]?.trim() ?? "";
  const scripts: string[] = [];

  html = html.replace(
    /<script\b[^>]*>([\s\S]*?)<\/script>/gi,
    (_full, code: string) => {
      const trimmed = code.trim();
      if (
        trimmed.includes("globalThis.tailwind") ||
        trimmed.includes("cdn.tailwindcss.com")
      ) {
        return "";
      }
      if (trimmed) {
        scripts.push(trimmed);
      }
      return "";
    },
  );

  html = stripImportedHtmlMetadata(html);
  html = rewritePageLinks(html, pageId);
  html = injectBrandLogo(html);
  html = injectBrandMarquee(html);

  if (pageId === "homepage") {
    html = injectHomepageCatalogSections(html);
    html = injectHomeFaqSection(html);
  }

  if (pageId === "faq") {
    html = injectFaqPageSection(html);
  }

  html = optimizeContentImages(html);

  return {
    title: decodeEntities(titleMatch?.[1]?.trim() ?? "Printing Hub"),
    description: decodeEntities(descriptionMatch?.[1]?.trim() ?? ""),
    bodyClass:
      bodyClassMatch?.[1] ??
      "bg-surface text-on-surface font-body antialiased selection:bg-primary selection:text-on-primary",
    html,
    scripts,
  };
}