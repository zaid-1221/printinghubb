import type { Metadata } from "next";

import {
  createHtmlPage,
  htmlPageMetadata,
} from "@/lib/content/html-page-route";

export const metadata: Metadata = htmlPageMetadata("services");

export default createHtmlPage("services");