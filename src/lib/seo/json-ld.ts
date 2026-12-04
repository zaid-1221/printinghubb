import type { FaqItem } from "@/lib/content/faq";
import type { CatalogProduct } from "@/lib/content/catalog-products";
import { PRINTING_HUB_CONTACT } from "@/lib/content/contact";
import {
  absoluteImageUrl,
  absoluteUrl,
} from "@/lib/seo/metadata";
import { SITE_NAME, SITE_TAGLINE } from "@/lib/seo/site";

export type JsonLd = Record<string, unknown>;

export function organizationJsonLd(): JsonLd {
  const url = absoluteUrl("/");
  const sameAs = [
    PRINTING_HUB_CONTACT.social.facebook,
    PRINTING_HUB_CONTACT.social.instagram,
    PRINTING_HUB_CONTACT.social.tiktok,
  ];

  return {
    "@context": "https://schema.org",
    "@type": "PrintShop",
    "@id": `${url}#organization`,
    name: SITE_NAME,
    description: SITE_TAGLINE,
    url,
    email: PRINTING_HUB_CONTACT.email,
    telephone: PRINTING_HUB_CONTACT.phoneTel,
    address: {
      "@type": "PostalAddress",
      streetAddress: "786 Plaza, 1st Floor, Machli Mandi, Urdu Bazar",
      addressLocality: "Lahore",
      addressCountry: "PK",
    },
    areaServed: {
      "@type": "Country",
      name: "Pakistan",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "10:00",
        closes: "19:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Saturday",
        opens: "10:00",
        closes: "17:00",
      },
    ],
    sameAs,
  };
}

export function webSiteJsonLd(): JsonLd {
  const url = absoluteUrl("/");
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${url}#website`,
    name: SITE_NAME,
    url,
    publisher: { "@id": `${url}#organization` },
    inLanguage: "en",
  };
}

export function faqPageJsonLd(items: readonly FaqItem[]): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function productJsonLd(
  product: CatalogProduct,
  handle: string,
): JsonLd {
  const url = absoluteUrl(`/products/${handle}`);
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.title,
    description: product.description,
    image: absoluteImageUrl(product.image),
    url,
    sku: handle,
    brand: {
      "@type": "Brand",
      name: SITE_NAME,
    },
    category: product.collectionLabel,
    offers: {
      "@type": "Offer",
      url,
      priceCurrency: "PKR",
      availability: "https://schema.org/InStock",
      seller: { "@id": `${absoluteUrl("/")}#organization` },
    },
  };
}

export function breadcrumbJsonLd(
  items: Array<{ name: string; pathname: string }>,
): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.pathname),
    })),
  };
}