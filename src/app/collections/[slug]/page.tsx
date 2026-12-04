import type { Metadata } from "next";
import { notFound } from "next/navigation";

import {
  createHtmlPage,
  htmlPageMetadata,
} from "@/lib/content/html-page-route";
import {
  HUB_COLLECTION_SLUGS,
  isHubCollectionSlug,
} from "@/lib/content/hub-collections";
import type { PageId } from "@/lib/content/pages";

type CollectionPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return HUB_COLLECTION_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: CollectionPageProps): Promise<Metadata> {
  const { slug } = await params;
  if (!isHubCollectionSlug(slug)) {
    return { title: "Not found" };
  }
  return htmlPageMetadata(slug as PageId);
}

export default async function CollectionPage({ params }: CollectionPageProps) {
  const { slug } = await params;
  if (!isHubCollectionSlug(slug)) {
    notFound();
  }

  const Page = createHtmlPage(slug as PageId);
  return <Page />;
}
