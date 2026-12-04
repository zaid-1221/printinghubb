import type { Metadata } from "next";
import { notFound } from "next/navigation";

import HtmlPage from "@/components/content/HtmlPage";
import JsonLd from "@/components/seo/JsonLd";
import {
  CATALOG_PRODUCT_HANDLES,
  getCatalogProduct,
  isCatalogProductHandle,
} from "@/lib/content/catalog-products";
import { loadCatalogProduct } from "@/lib/content/load";
import { breadcrumbJsonLd, productJsonLd } from "@/lib/seo/json-ld";
import { buildPageMetadata } from "@/lib/seo/metadata";

type ProductPageProps = {
  params: Promise<{ handle: string }>;
};

export function generateStaticParams() {
  return CATALOG_PRODUCT_HANDLES.map((handle) => ({ handle }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { handle } = await params;
  const product = getCatalogProduct(handle);
  if (!product) {
    return { title: "Not found" };
  }
  return buildPageMetadata({
    title: `${product.title} — Printing Hub`,
    description: product.description,
    pathname: `/products/${handle}`,
    imagePath: product.image,
  });
}

export default async function CatalogProductPage({ params }: ProductPageProps) {
  const { handle } = await params;
  if (!isCatalogProductHandle(handle)) {
    notFound();
  }

  const page = loadCatalogProduct(handle);
  const product = getCatalogProduct(handle);
  if (!product) {
    notFound();
  }

  return (
    <>
      <JsonLd
        data={[
          productJsonLd(product, handle),
          breadcrumbJsonLd([
            { name: "Home", pathname: "/" },
            { name: "Services", pathname: "/services" },
            {
              name: product.collectionLabel,
              pathname: `/collections/${product.collectionSlug}`,
            },
            { name: product.title, pathname: `/products/${handle}` },
          ]),
        ]}
      />
      <HtmlPage
        html={page.html}
        scripts={page.scripts}
        bodyClass={page.bodyClass}
      />
    </>
  );
}
