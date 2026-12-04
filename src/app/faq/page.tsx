import type { Metadata } from "next";

import JsonLd from "@/components/seo/JsonLd";
import {
  createHtmlPage,
  htmlPageMetadata,
} from "@/lib/content/html-page-route";
import { FAQ_ITEMS } from "@/lib/content/faq";
import { faqPageJsonLd } from "@/lib/seo/json-ld";

export const metadata: Metadata = htmlPageMetadata("faq");

const FaqContent = createHtmlPage("faq");

export default function FaqPage() {
  return (
    <>
      <JsonLd data={faqPageJsonLd(FAQ_ITEMS)} />
      <FaqContent />
    </>
  );
}