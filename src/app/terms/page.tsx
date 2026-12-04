import type { Metadata } from "next";

import {
  createHtmlPage,
  htmlPageMetadata,
} from "@/lib/content/html-page-route";

export const metadata: Metadata = htmlPageMetadata("terms");

export default createHtmlPage("terms");