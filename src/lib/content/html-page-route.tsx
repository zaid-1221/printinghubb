import type { Metadata } from "next";

import HtmlPage from "@/components/content/HtmlPage";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { pathnameForPageId } from "@/lib/seo/paths";
import { loadPage } from "./load";
import type { PageId } from "./pages";

/** HTML is read from disk / renderers at build time so Vercel CDN + Hostinger static hosting can cache full pages. */
export function createHtmlPage(pageId: PageId) {
  function Page() {
    const page = loadPage(pageId);
    return (
      <HtmlPage
        html={page.html}
        scripts={page.scripts}
        bodyClass={page.bodyClass}
      />
    );
  }

  return Page;
}

export function htmlPageMetadata(pageId: PageId): Metadata {
  const page = loadPage(pageId);
  return buildPageMetadata({
    title: page.title,
    description: page.description,
    pathname: pathnameForPageId(pageId),
    noindex: pageId === "product-detail",
  });
}
